import { NextResponse } from "next/server";

const GO_URL = process.env.GO_FILTER_URL || "http://localhost:8081/filter";

export async function POST(req: Request) {
    try {
        const body = await req.json();

        const goRes = await fetch(GO_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body),
        });

        const data = await goRes.json();

        // Normalize response to the shape your UI expects
        return NextResponse.json(
            {
                filtered: data.filtered ?? "",
                original: data.original ?? "",
            },
            { status: goRes.status }
        );

    } catch (err: any) {
        return NextResponse.json(
            { error: err.message || "Server error" },
            { status: 500 }
        );
    }
}
