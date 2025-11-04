import { NextResponse } from "next/server";
import crypto from "crypto";
import { v4 as uuidv4 } from "uuid";
import { db } from "@/lib/data/db"; // Your centralized Postgres pool
import { s3PutObject, getS3Url } from "@/lib/s3";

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
        await s3PutObject(s3Key, fileBuffer, file.type);

        // Generate URL using centralized function
        const s3Url = getS3Url(s3Key);

        // Insert into Postgres using centralized data access
        const client = await db.connect();
        try {
            await client.query(
                `INSERT INTO "Upload"(uuid, s3_path, sha256sum) VALUES($1, $2, $3)`,
                [fileUUID, s3Url, sha256sum]
            );
        } finally {
            client.release();
        }

        return NextResponse.json({
            uuid: fileUUID,
            url: s3Url,
            sha256sum,
            filename: file.name, // include original filename for frontend
        });
    } catch (err) {
        console.error("Upload error:", err);
        return NextResponse.json({ error: "Upload failed" }, { status: 500 });
    }
}
