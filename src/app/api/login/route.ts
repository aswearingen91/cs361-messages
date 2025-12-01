import { cookies } from "next/headers";

export async function POST(req: Request) {
    const { email, password } = await req.json();

    // Call your Go login endpoint (adjust URL as needed)
    const resp = await fetch(`${process.env.NEXT_PUBLIC_AUTH_URL}/user/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
    });

    if (!resp.ok) {
        return new Response("Invalid credentials", { status: 401 });
    }

    // Your Go backend must send back a session token or JWT
    const data = await resp.json();
    const token = data.token; // assume your Go login returns { token: "..." }

    // Set session cookie
    cookies().set("session", token, {
        httpOnly: true,
        secure: true,
        sameSite: "strict",
        path: "/",
        maxAge: 60 * 60 * 24 * 7 // 7 days
    });

    return Response.json({ success: true });
}
