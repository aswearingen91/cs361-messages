// app/lib/hashClient.ts

type HashAlgorithm = "sha1" | "sha256";

export interface HashRequest {
    input: string;
    hash?: HashAlgorithm; // optional, defaults to sha256
}

export interface HashResponse {
    hash: string;
}

const HASH_SERVICE_URL =
    process.env.NEXT_PUBLIC_HASH_SERVICE_URL || "http://localhost:9090/hash";

/**
 * Calls the Go hashing microservice
 * @param payload HashRequest
 * @returns HashResponse
 */
export async function computeHash(payload: HashRequest): Promise<HashResponse> {
    try {
        const res = await fetch(HASH_SERVICE_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
        });

        if (!res.ok) {
            let msg = await res.text();
            throw new Error(`Hash service error (${res.status}): ${msg}`);
        }

        return (await res.json()) as HashResponse;
    } catch (err: any) {
        console.error("❌ Hash Client Error:", err);
        throw new Error("Failed to reach hashing service");
    }
}
