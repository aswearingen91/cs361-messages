// src/lib/steg.ts

const STEG_SERVICE_URL =
    process.env.NEXT_PUBLIC_STEG_SERVICE_URL || "http://localhost:8080";

// -------------------------
// Encode
// -------------------------
export async function encode(file: File, message: string): Promise<Blob> {
    const form = new FormData();
    form.append("image", file);       // <-- send real file
    form.append("message", message);  // <-- send message as normal field

    const resp = await fetch(`${STEG_SERVICE_URL}/encode`, {
        method: "POST",
        body: form, // <-- browser sets multipart boundary
    });

    if (!resp.ok) {
        const text = await resp.text();
        throw new Error(`Steganography encode failed: ${resp.status} ${text}`);
    }

    const data = await resp.json();

    // Convert returned base64 PNG into a Blob
    const byteChars = atob(data.imageBase64);
    const byteNumbers = new Array(byteChars.length);
    for (let i = 0; i < byteChars.length; i++) {
        byteNumbers[i] = byteChars.charCodeAt(i);
    }
    const byteArray = new Uint8Array(byteNumbers);

    return new Blob([byteArray], { type: "image/png" });
}

// -------------------------
// Decode
// -------------------------
export interface DecodeResponse {
    message: string;
}

export async function decode(file: File): Promise<string> {
    const form = new FormData();
    form.append("image", file); // <-- send file instead of JSON

    const resp = await fetch(`${STEG_SERVICE_URL}/decode`, {
        method: "POST",
        body: form,
    });

    if (!resp.ok) {
        const text = await resp.text();
        throw new Error(`Stego decode failed: ${resp.status} ${text}`);
    }

    const data: DecodeResponse = await resp.json();
    return data.message;
}
