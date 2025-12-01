import { NextResponse } from "next/server";

export async function POST() {
    // Deletes the cookie by setting it expired
    const res = NextResponse.json({ message: "Logged out" });
    res.cookies.set("token", "", {
        httpOnly: true,
        secure: true,
        sameSite: "strict",
        expires: new Date(0),  // instantly expired
        path: "/",
    });
    return res;
}
