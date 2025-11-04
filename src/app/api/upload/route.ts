import { NextResponse } from "next/server";
import crypto from "crypto";
import { v4 as uuidv4 } from "uuid";

import { s3PutObject } from "@/lib/s3";

import { createUpload } from "@/lib/data/uploads";


const BUCKET_NAME = process.env.S3_BUCKET_NAME!;
const REGION = process.env.AWS_REGION || "us-east-1";

export async function POST(req: Request) {
    try {
        const formData = await req.formData();
        const file = formData.get("file") as File;

        if (!file) {
            return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
        }

        const fileUUID = uuidv4();
        const extension = file.name.split(".").pop();
        const s3Key = `${fileUUID}.${extension}`;
        const fileBuffer = Buffer.from(await file.arrayBuffer());
        const sha256sum = crypto.createHash("sha256").update(fileBuffer).digest("hex");

        await s3PutObject(s3Key, fileBuffer);

        const s3Url = `https://${BUCKET_NAME}.s3.${REGION}.amazonaws.com/${s3Key}`;

        // ✅ Single line to insert upload
        await createUpload({ uuid: fileUUID, s3_path: s3Url, sha256sum });

        return NextResponse.json({ uuid: fileUUID, url: s3Url, sha256sum });
    } catch (err) {
        console.error("Upload error:", err);
        return NextResponse.json({ error: "Upload failed" }, { status: 500 });
    }
}
