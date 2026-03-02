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

export function GET(request: NextRequest) {
    const response = NextResponse.json({ status: "ok" });
    return withCors(request, response);
}

