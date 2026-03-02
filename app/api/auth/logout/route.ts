import { NextRequest, NextResponse } from "next/server";
import { config } from "@/lib/config";

function withCors(request: NextRequest, response: NextResponse) {
    const origin = request.headers.get("origin") || "";
    if (config.app.allowedOrigins.includes(origin)) {
        response.headers.set("Access-Control-Allow-Origin", origin);
        response.headers.set("Vary", "Origin");
    }
    response.headers.set(
        "Access-Control-Allow-Headers",
        "Origin, X-Requested-With, Content-Type, Accept, Authorization"
    );
    response.headers.set(
        "Access-Control-Allow-Methods",
        "GET,POST,PUT,PATCH,DELETE,OPTIONS"
    );
    response.headers.set("Access-Control-Allow-Credentials", "true");
    return response;
}

export function OPTIONS(request: NextRequest) {
    const response = NextResponse.json({}, { status: 200 });
    return withCors(request, response);
}

export async function POST(request: NextRequest) {
    const response = NextResponse.json({ success: true }, { status: 200 });
    response.cookies.set("vami_token", "", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 0,
    });
    return withCors(request, response);
}
