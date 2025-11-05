// /app/api/delete/route.ts
import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(req: Request) {
    try {
        const { sha256sum } = await req.json(); // ✅ use req.json(), not formData()

        if (!sha256sum) {
            return NextResponse.json(
                { error: "Missing sha256sum" },
                { status: 400 }
            );
        }

        // Soft-delete by setting `deleted` to true
        const upload = await db.upload.updateMany({
            where: { sha256sum },
            data: { deleted: true },
        });

        if (upload.count === 0) {
            return NextResponse.json(
                { error: "Upload not found" },
                { status: 404 }
            );
        }

        return NextResponse.json({ success: true });
    } catch (err) {
        console.error("Encountered error while deleting image:", err);
        return NextResponse.json(
            { error: "Failed to delete image" },
            { status: 500 }
        );
    }
}
