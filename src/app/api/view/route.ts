import { NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";
import { db } from "@/lib/db"; // Prisma client
import { s3PutObject, getS3Url, s3GetObject, getS3ImageBase64 } from "@/lib/s3";
import { computeHash } from "@/lib/hashClient";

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

        // Convert file to buffer
        const fileBuffer = Buffer.from(await file.arrayBuffer());

        // Convert buffer → hex for hashing
        const fileHex = fileBuffer.toString("hex");

        // --- 🔐 Compute SHA256 using Go service ---
        const { hash: sha256sum } = await computeHash({
            input: fileHex,
            hash: "sha256",
        });

        // Lookup upload record by sha256sum
        const uploads = await db.upload.findMany({
            where: {
                sha256sum: {
                    equals: sha256sum,
                },
            },
        });

        if (!uploads.length) {
            return NextResponse.json({ error: "No matching message found for this image." }, { status: 404 });
        }

        const message = uploads[0].message;

        return NextResponse.json({
            message,
        });
    } catch (err) {
        console.error("Image not found error:", err);
        return NextResponse.json(
            { error: "Could not find a message with that image." },
            { status: 500 }
        );
    }
}
