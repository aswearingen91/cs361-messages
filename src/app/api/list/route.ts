import { NextResponse } from "next/server";
import crypto from "crypto";
import { v4 as uuidv4 } from "uuid";
import { db } from "@/lib/db"; // Prisma client
import {s3PutObject, getS3Url, s3GetObject, getS3ImageBase64} from "@/lib/s3";

export async function POST(req: Request) {
    try {

        //
        const uploads = await db.upload.findMany({
            where: {
                sha256sum: {
                    equals: sha256sum,
                },
            },
        });



        const response = await Promise.all(
            uploads.map(async (upload) => {
                const image = await getS3ImageBase64(upload.s3_path);
                return {
                    message: upload.message,
                    sha256sum: upload.sha256sum,
                    image,
                };
            })
        );


        //Get S3 URL
        //let imageFile = await getS3ImageBase64(imagePath);


        return NextResponse.json({
           message: message,
        });
    } catch (err) {
        console.error("Image not found error:", err);
        return NextResponse.json({ error: "Could not find a message with that image." }, { status: 500 });
    }
}
