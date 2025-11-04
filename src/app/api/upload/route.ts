import { NextResponse } from "next/server";
import crypto from "crypto";
import { v4 as uuidv4 } from "uuid";
import { db } from "@/lib/db"; // Prisma client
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

        // Convert to Buffer and hash it
        const fileBuffer = Buffer.from(await file.arrayBuffer());
        const sha256sum = crypto.createHash("sha256").update(fileBuffer).digest("hex");

        // Upload to S3 (immutably)
        await s3PutObject(s3Key, fileBuffer, file.type);

        // Get S3 URL (ensure it's a string)
        const s3Url = await getS3Url(s3Key);


        // Record in Postgres via Prisma transaction
        const uploadRecord = await db.$transaction(async (tx) => {
            return await tx.upload.create({
                data: {
                    uuid: fileUUID,
                    s3_path: s3Url,
                    sha256sum,
                },
            });
        });

        return NextResponse.json({
            uuid: uploadRecord.uuid,
            url: uploadRecord.s3_path,
            sha256sum,
            filename: file.name,
        });
    } catch (err) {
        console.error("Upload error:", err);
        return NextResponse.json({ error: "Upload failed" }, { status: 500 });
    }
}
