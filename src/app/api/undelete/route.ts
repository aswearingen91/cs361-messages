import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(req: Request) {
    try {
        const { uuid } = await req.json();
        if (!uuid)
            return NextResponse.json({ error: "Missing uuid" }, { status: 400 });

        const upload = await db.upload.update({
            where: { uuid },
            data: { deleted: false },
        });

        return NextResponse.json({ upload });
    } catch (err) {
        console.error("Error undeleting upload:", err);
        return NextResponse.json(
            { error: "Failed to undelete upload" },
            { status: 500 }
        );
    }
}
