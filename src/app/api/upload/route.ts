import { NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";
import { db } from "@/lib/db"; // Prisma client
import { s3PutObject, getS3Url } from "@/lib/s3";
import { computeHash } from "@/lib/hashClient";

export async function POST(req: Request) {
    try {
        const formData = await req.formData();
        const file = formData.get("file") as File;
        const message = formData.get("message")?.toString();

        if (!file) {
            return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
        }

        if (!message || !message.trim()) {
            return NextResponse.json({ error: "Message is required" }, { status: 400 });
        }

        // Generate UUID and sanitize filename
        const fileUUID = uuidv4();
        const extension = file.name.split(".").pop();
        const s3Key = `${fileUUID}.${extension}`;

        // Convert to Buffer
        const fileBuffer = Buffer.from(await file.arrayBuffer());

        // Convert buffer → hex so Go service can hash it as a string
        const fileHex = fileBuffer.toString("hex");

        // --- 🔐 HASH USING GO SERVICE ---
        const { hash: sha256sum } = await computeHash({
            input: fileHex,
            hash: "sha256",
        });

        // Upload to S3
        await s3PutObject(s3Key, fileBuffer, file.type);

        // Get S3 URL
        const s3Url = await getS3Url(s3Key);

        // Insert record into Postgres
        const uploadRecord = await db.$transaction(async (tx) => {
            return tx.upload.create({
                data: {
                    uuid: fileUUID,
                    s3_path: s3Url,
                    sha256sum,
                    message,
                },
            });
        });

        return NextResponse.json({
            uuid: uploadRecord.uuid,
            url: uploadRecord.s3_path,
            sha256sum,
            message: uploadRecord.message,
            filename: file.name,
        });
    } catch (err) {
        console.error("Upload error:", err);
        return NextResponse.json({ error: "Upload failed" }, { status: 500 });
    }
}
