// src/lib/steg.ts

const STEG_SERVICE_URL = process.env.NEXT_PUBLIC_STEG_SERVICE_URL || "http://localhost:8080";

export async function encode(file: File, message: string) {
    const form = new FormData();
    form.append("image", file);
    form.append("message", message);

    const resp = await fetch(`${STEG_SERVICE_URL}/encode`, {
        method: "POST",
        body: form,
    });

    if (!resp.ok) {
        throw new Error(`Steganography encode failed: ${resp.statusText}`);
    }

    const blob = await resp.blob();
    return blob; // PNG with embedded message
}

export async function decode(file: File) {
    const form = new FormData();
    form.append("image", file);

    const resp = await fetch(`${STEG_SERVICE_URL}/decode`, {
        method: "POST",
        body: form,
    });

    if (!resp.ok) {
        throw new Error(`Steganography decode failed: ${resp.statusText}`);
    }

    return await resp.json();
}
