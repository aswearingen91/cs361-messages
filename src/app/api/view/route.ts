import { NextResponse } from "next/server";
import crypto from "crypto";
import { v4 as uuidv4 } from "uuid";
import { db } from "@/lib/db"; // Prisma client
import {s3PutObject, getS3Url, s3GetObject, getS3ImageBase64} from "@/lib/s3";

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

        // Convert to Buffer and hash it
        const fileBuffer = Buffer.from(await file.arrayBuffer());
        const sha256sum = crypto.createHash("sha256").update(fileBuffer).digest("hex");

        //
        const uploads = await db.upload.findMany({
            where: {
                sha256sum: {
                    equals: sha256sum,
                },
            },
        });

        const message = uploads[0].message;


        // Get S3 URL
        //const imageFile = await getS3ImageBase64(imagePath);


        return NextResponse.json({
           message: message,
        });
    } catch (err) {
        console.error("Image not found error:", err);
        return NextResponse.json({ error: "Could not find a message with that image." }, { status: 500 });
    }
}
