import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { S3Client, GetObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

// Create an S3 client
const s3 = new S3Client({
    region: process.env.AWS_REGION,
});

export async function GET() {
    try {
        // Fetch all non-deleted uploads
        const uploads = await db.upload.findMany({
            where: { deleted: false },
            orderBy: { created_at: "desc" },
        });

        if (uploads.length === 0) {
            return NextResponse.json({ uploads: [] });
        }

        // Create pre-signed URLs for each file (valid for 1 hour)
        const results = await Promise.all(
            uploads.map(async (upload) => {
                // Parse bucket and key from s3_path (e.g. https://bucket.s3.us-west-2.amazonaws.com/key.png)
                const url = new URL(upload.s3_path);
                const bucket = url.hostname.split(".")[0];
                const key = decodeURIComponent(url.pathname.slice(1));

                const command = new GetObjectCommand({ Bucket: bucket, Key: key });
                const signedUrl = await getSignedUrl(s3, command, { expiresIn: 3600 }); // 1 hour = 3600s

                return {
                    uuid: upload.uuid,
                    message: upload.message,
                    sha256sum: upload.sha256sum,
                    created_at: upload.created_at,
                    image_url: signedUrl,
                };
            })
        );

        return NextResponse.json({ uploads: results });
    } catch (err) {
        console.error("Error generating list with presigned URLs:", err);
        return NextResponse.json(
            { error: "Failed to list uploads." },
            { status: 500 }
        );
    }
}
