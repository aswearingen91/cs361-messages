// file: src/app/api/auth/session/route.ts

import { cookies } from "next/headers";
import { jwtVerify } from "jose";

// Shared secret (from .env)
const JWT_SECRET = process.env.JWT_SECRET || "super-secret-key-change-me";

export async function GET() {
    // --- Get cookie ---
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    if (!token) {
        return Response.json({ authenticated: false });
    }

    try {
        // --- Verify and decode JWT ---
        const { payload } = await jwtVerify(
            token,
            new TextEncoder().encode(JWT_SECRET)
        );

        // payload should contain: username, user_id, exp
        const user = {
            username: payload.username as string,
            user_id: payload.user_id as string,
        };

        return Response.json({
            authenticated: true,
            username: user.username,
            user_id: user.user_id,
        });

    } catch (err) {
        console.error("JWT verification failed:", err);
        return Response.json({ authenticated: false });
    }
}
