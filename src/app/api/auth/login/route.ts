import { NextResponse } from "next/server";

export async function POST(req: Request) {
    const { username, password } = await req.json();
    const AUTH_URL = process.env.NEXT_PUBLIC_AUTH_URL;

    const res = await fetch(`${AUTH_URL}/user/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
    });

    const data = await res.json();

    if (!res.ok) {
        return NextResponse.json({ error: data.message || "Login failed" }, { status: 401 });
    }

    const token = data.token;

    // Set secure HTTP-only cookie
    const response = NextResponse.json({ message: "Logged in" });
    response.cookies.set("token", token, {
        httpOnly: true,
        secure: true,
        sameSite: "strict",
        path: "/",
        maxAge: 60 * 60 * 24, // 24 hours
    });

    return response;
}
