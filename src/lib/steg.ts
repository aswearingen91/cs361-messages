// src/lib/steg.ts
const STEG_SERVICE_URL = process.env.NEXT_PUBLIC_STEG_SERVICE_URL || "http://localhost:8080";

// Helper: read File as base64
async function fileToBase64(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve((reader.result as string).split(",")[1]);
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}

export interface EncodeResponse {
    imageBase64: string;
    filename: string;
}

export interface DecodeResponse {
    message: string;
}

export async function encode(file: File, message: string): Promise<Blob> {
    const imageBase64WithPrefix = await fileToBase64(file);

    // Remove any prefix (PNG, JPEG, WebP, etc.)
    const strippedBase64 = imageBase64WithPrefix.replace(/^data:.*;base64,/, "");

    const resp = await fetch(`${STEG_SERVICE_URL}/encode`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            image: strippedBase64,   // MUST MATCH GO STRUCT
            message
        }),
    });

    if (!resp.ok) {
        const text = await resp.text();
        throw new Error(`Steganography encode failed: ${resp.status}` + " " + text);
    }

    const data = await resp.json();

    // Convert returned base64 back to binary
    const byteChars = atob(data.imageBase64);
    const byteArray = new Uint8Array(byteChars.length);

    for (let i = 0; i < byteChars.length; i++) {
        byteArray[i] = byteChars.charCodeAt(i);
    }

    return new Blob([byteArray], { type: "image/png" });
}




export async function decode(file: File): Promise<string> {
    const imageBase64 = await fileToBase64(file);

    const resp = await fetch(`${STEG_SERVICE_URL}/decode`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imageBase64 }),
    });

    if (!resp.ok) {
        throw new Error(`Steganography decode failed: ${resp.statusText}`);
    }

    const data: DecodeResponse = await resp.json();
    return data.message;
}
