import { NextResponse } from "next/server";
import crypto from "crypto";
import { v4 as uuidv4 } from "uuid";
import { db } from "@/lib/db"; // Prisma client
import {s3PutObject, getS3Url, s3GetObject, getS3ImageBase64} from "@/lib/s3";

export async function POST(req: Request) {
    try {
        const formData = await req.formData();
        const sha256sum = formData.get("sha256sum") as string;

        if (!sha256sum) {
            return NextResponse.json({ error: "Checksum not provided can not delete." }, { status: 400 });
        }

        //
        const uploads = await db.upload.findMany({
            where: {
                sha256sum: {
                    equals: sha256sum,
                },
            },
        });

        const uuid = uploads[0].uuid;


        // Get S3 URL
        //const imageFile = await getS3ImageBase64(imagePath);
        await db.upload.updateMany({
            data: {
                deleted: true,
            },
            where: {
                sha256sum: {
                    equals: sha256sum,
                },
            },
        });

        return NextResponse.json({});
    } catch (err) {
        console.error("Encountered error while deleting image:", err);
        return NextResponse.json({ error: "Could not delete the image." }, { status: 500 });
    }
}
