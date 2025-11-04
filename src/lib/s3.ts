import { S3Client, PutObjectCommand, GetObjectCommand, ListObjectsV2Command } from "@aws-sdk/client-s3";

// Bucket name is required
const BUCKET_NAME = process.env.S3_BUCKET_NAME;
if (!BUCKET_NAME) throw new Error("S3_BUCKET_NAME not set in environment variables");

// S3 client with default config chain (region autodetected)
const s3 = new S3Client({});

// Upload a file
export async function s3PutObject(s3Key: string, buffer: Buffer, contentType?: string) {
    return s3.send(
        new PutObjectCommand({
            Bucket: BUCKET_NAME,
            Key: s3Key,
            Body: buffer,
            ContentType: contentType,
        })
    );
}

// Download file
export async function s3GetObject(s3Key: string) {
    const response = await s3.send(
        new GetObjectCommand({
            Bucket: BUCKET_NAME,
            Key: s3Key,
        })
    );

    // Convert Readable stream to Buffer
    const chunks: any[] = [];
    for await (const chunk of response.Body as any) {
        chunks.push(chunk);
    }
    return Buffer.concat(chunks);
}

// List objects
export async function s3ListObjects(prefix?: string) {
    const response = await s3.send(
        new ListObjectsV2Command({
            Bucket: BUCKET_NAME,
            Prefix: prefix,
        })
    );
    return response.Contents ?? [];
}

// ----------------------
// Fully dynamic S3 URL
// ----------------------
export async function getS3Url(s3Key: string): Promise<string> {
    // Resolve region dynamically
    let region: string;

    if (typeof s3.config.region === "function") {
        region = await s3.config.region();
    } else {
        region = s3.config.region || "us-east-1"; // fallback
    }

    return `https://${BUCKET_NAME}.s3.${region}.amazonaws.com/${s3Key}`;
}
