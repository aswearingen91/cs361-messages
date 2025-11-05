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

export async function getS3Image(s3_path: string): Promise<Buffer> {
    // Example: https://aswearingen-cs361.s3.us-west-2.amazonaws.com/81b99c3a-a682-4444-8386-d5bd46bc5731.png
    const url = new URL(s3_path);

    // Extract bucket name and region from hostname
    // Hostname format: <bucket>.s3.<region>.amazonaws.com
    const hostParts = url.hostname.split(".");
    const bucket = hostParts[0]; // "aswearingen-cs361"
    const key = decodeURIComponent(url.pathname.slice(1)); // remove leading '/'

    const command = new GetObjectCommand({
        Bucket: bucket,
        Key: key,
    });

    const response = await s3.send(command);

    if (!response.Body) {
        throw new Error("S3 object has no body");
    }

    // Convert the stream to a Buffer (images are binary)
    const chunks: Buffer[] = [];
    for await (const chunk of response.Body as any) {
        chunks.push(chunk);
    }

    return Buffer.concat(chunks);
}

export async function getS3ImageBase64(s3_path: string): Promise<string> {
    const imageBuffer = await getS3Image(s3_path);
    const base64 = imageBuffer.toString("base64");
    return `data:image/jpeg;base64,${base64}`; // change MIME type if needed
}

