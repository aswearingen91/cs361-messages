import { NextResponse } from "next/server";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { v4 as uuidv4 } from "uuid";
import crypto from "crypto";
import { Pool } from "pg";

// ----- ENV VARIABLES -----
const BUCKET_NAME = process.env.S3_BUCKET_NAME!;
const REGION = process.env.AWS_REGION || "us-east-1";

// Postgres Pool using separate password variable
const pool = new Pool({
    host: process.env.DB_HOST || "localhost",
    port: Number(process.env.DB_PORT) || 5432,
    database: process.env.DB_NAME || "mydb",
    user: process.env.DB_USER || "postgres",
    password: process.env.DB_PASSWORD,
    ssl: process.env.DB_SSL === "true",
});

// AWS S3 client (uses default credentials chain)
const s3 = new S3Client({ region: REGION });

export async function POST(req: Request) {
    try {
        const formData = await req.formData();
        const file = formData.get("file") as File;

        if (!file) {
            return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
        }

        // Generate UUID and sanitize filename
        const fileUUID = uuidv4();
        const extension = file.name.split(".").pop();
        const s3Key = `${fileUUID}.${extension}`;

        const fileBuffer = Buffer.from(await file.arrayBuffer());

        // Compute SHA-256 hash
        const sha256sum = crypto.createHash("sha256").update(fileBuffer).digest("hex");

        // Upload to S3
        await s3.send(
            new PutObjectCommand({
                Bucket: BUCKET_NAME,
                Key: s3Key,
                Body: fileBuffer,
                ContentType: file.type,
            })
        );

        const s3Url = `https://${BUCKET_NAME}.s3.${REGION}.amazonaws.com/${s3Key}`;

        // Insert into Postgres
        const client = await pool.connect();
        try {
            await client.query(
                "INSERT INTO uploads(uuid, s3_path, sha256sum) VALUES($1, $2, $3)",
                [fileUUID, s3Url, sha256sum]
            );
        } finally {
            client.release();
        }

        return NextResponse.json({ uuid: fileUUID, url: s3Url, sha256sum });
    } catch (err) {
        console.error("Upload error:", err);
        return NextResponse.json({ error: "Upload failed" }, { status: 500 });
    }
}
