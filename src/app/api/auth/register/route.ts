// file: src/app/api/auth/register/route.ts

import { NextResponse } from "next/server";

export async function POST(req: Request) {
    const { username, password } = await req.json();

    if (!username?.trim() || !password?.trim()) {
        return NextResponse.json({ error: "Username and password are required" }, { status: 400 });
    }

    const AUTH_URL = process.env.NEXT_PUBLIC_AUTH_URL;

    try {
        // Call Go backend
        const resp = await fetch(`${AUTH_URL}/user`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, password }),
        });

        const data = await resp.json();

        if (!resp.ok) {
            return NextResponse.json({ error: data.error || "Account creation failed" }, { status: resp.status });
        }

        // Optionally, log the user in immediately
        const loginResp = await fetch(`${AUTH_URL}/user/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, password }),
        });

        if (!loginResp.ok) {
            return NextResponse.json({ error: "Account created, but login failed" }, { status: 500 });
        }

        const loginData = await loginResp.json();
        const token = loginData.token;

        const response = NextResponse.json({ message: "Account created successfully" });

        // Set session cookie
        response.cookies.set("token", token, {
            httpOnly: true,
            secure: true,
            sameSite: "strict",
            path: "/",
            maxAge: 60 * 60 * 24 * 7, // 7 days
        });

        return response;

    } catch (err) {
        console.error("Register error:", err);
        return NextResponse.json({ error: "Server error" }, { status: 500 });
    }
}
