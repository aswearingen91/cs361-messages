// file: src/app/api/auth/logout/route.ts
import { NextResponse } from "next/server";

export async function POST() {
    const response = NextResponse.json({ message: "Logged out" });

    // Delete the cookie by setting it with maxAge=0 or expires in the past
    response.cookies.set("token", "", {
        httpOnly: true,
        secure: true,       // MUST match login
        sameSite: "strict", // MUST match login
        path: "/",          // MUST match login
        expires: new Date(0),
    });

    return response;
}
