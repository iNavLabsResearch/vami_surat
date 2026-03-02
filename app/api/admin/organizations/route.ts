import { NextRequest, NextResponse } from "next/server";
import { config } from "@/lib/config";
import { organizationSchema } from "@/lib/validation";
import { OrganizationRepository } from "@/lib/database";
import { ROLES } from "@/lib/constants";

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

export async function GET(request: NextRequest) {
    const role = request.headers.get("x-user-role");

    if (role !== ROLES.SOFTWARE_OWNER) {
        const response = NextResponse.json(
            { error: "Forbidden" },
            { status: 403 }
        );
        return withCors(request, response);
    }

    try {
        const organizations = await OrganizationRepository.listAll();
        const response = NextResponse.json({ data: organizations });
        return withCors(request, response);
    } catch (error) {
        console.error("List organizations error:", error);
        const response = NextResponse.json(
            { error: "Unable to fetch organizations" },
            { status: 500 }
        );
        return withCors(request, response);
    }
}

export async function POST(request: NextRequest) {
    const role = request.headers.get("x-user-role");

    if (role !== ROLES.SOFTWARE_OWNER) {
        const response = NextResponse.json(
            { error: "Forbidden" },
            { status: 403 }
        );
        return withCors(request, response);
    }

    try {
        const json = await request.json();
        const parsed = organizationSchema.safeParse(json);

        if (!parsed.success) {
            const response = NextResponse.json(
                { error: parsed.error.flatten().fieldErrors },
                { status: 400 }
            );
            return withCors(request, response);
        }

        const organization = await OrganizationRepository.create(parsed.data);

        const response = NextResponse.json(
            { data: organization },
            { status: 201 }
        );
        return withCors(request, response);
    } catch (error) {
        console.error("Create organization error:", error);
        const response = NextResponse.json(
            { error: "Unable to create organization" },
            { status: 500 }
        );
        return withCors(request, response);
    }
}

