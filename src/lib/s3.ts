// lib/s3.ts
import {PutObjectCommand, S3Client} from "@aws-sdk/client-s3";

const s3 = new S3Client({
  region: process.env.AWS_REGION!,
});

// ----- ENV VARIABLES -----
const BUCKET_NAME = process.env.S3_BUCKET_NAME!;
const REGION = process.env.AWS_REGION || "us-west-2";
const s3Url = `https://${BUCKET_NAME}.s3.${REGION}.amazonaws.com/`;


// Upload to S3
export async function s3PutObject(s3Key: string, buffer: Buffer) {
    return await s3.send(
        new PutObjectCommand({
            Bucket: BUCKET_NAME,
            Key: s3Key,
            Body: buffer,
        })
    ); // contains ETag, etc.
}


export async function s3GetObject(s3Key: string) {
    const response = await s3.send(
        new GetObjectCommand({
            Bucket: BUCKET_NAME,
            Key: s3Key,
        })
    );

    // The object data is in response.Body as a stream (Readable)
    // To get it as a string or buffer:
    return await streamToBuffer(response.Body);
}

// helper: convert stream to buffer
async function streamToBuffer(stream: any): Promise<Buffer> {
    const chunks: any[] = [];
    for await (const chunk of stream) {
        chunks.push(chunk);
    }
    return Buffer.concat(chunks);
}

export async function s3ListObjects(prefix?: string) {
    const response = await s3.send(
        new ListObjectsV2Command({
            Bucket: BUCKET_NAME,
            Prefix: prefix, // optional, can be undefined
        })
    );

    // response.Contents is an array of objects with Key, Size, LastModified, etc.
    return response.Contents ?? [];
}