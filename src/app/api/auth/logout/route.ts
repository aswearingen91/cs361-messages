import { NextResponse } from "next/server";

export async function POST() {
    const res = NextResponse.json({ message: "Logged out" });

    res.cookies.set("token", "", {
        httpOnly: true,
        secure: true,      // MUST match login
        sameSite: "strict", // MUST match login
        expires: new Date(0),
        path: "/",
    });

    return res;
}
