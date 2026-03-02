import { NextRequest, NextResponse } from "next/server";
import { createAnonSupabaseClient, createServiceSupabaseClient } from "@/lib/settings";
import { config } from "@/lib/config";
import { loginSchema } from "@/lib/validation";
import { signToken } from "@/lib/auth";
import { ROLES } from "@/lib/constants";

function getRoleRedirect(role: string): string {
    if (role === ROLES.SOFTWARE_OWNER) return "/admin";
    if (role === ROLES.PUMP_OWNER) return "/dashboard/owner";
    return "/dashboard/manager";
}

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
    try {
        const json = await request.json();
        const parsed = loginSchema.safeParse(json);

        if (!parsed.success) {
            const response = NextResponse.json(
                { error: parsed.error.flatten().fieldErrors },
                { status: 400 }
            );
            return withCors(request, response);
        }

        const { email, password } = parsed.data;

        const anonClient = createAnonSupabaseClient();

        const { data, error } = await anonClient.auth.signInWithPassword({
            email,
            password,
        });

        if (error || !data?.user) {
            const response = NextResponse.json(
                { error: "Invalid email or password" },
                { status: 401 }
            );
            return withCors(request, response);
        }

        const user = data.user;
        const metadata = user.user_metadata as Record<string, unknown> | null;

        let orgId = (metadata?.org_id as string | undefined) || "";
        let role = (metadata?.role as string | undefined) || "branch_manager";
        let fullName = (metadata?.full_name as string | undefined) || user.email || "User";

        // If org_id is missing from auth metadata, look it up in the users table.
        // This handles software_owner accounts created via SQL seed.
        if (!orgId) {
            const serviceClient = createServiceSupabaseClient();
            const { data: dbUser } = await serviceClient
                .from("users")
                .select("org_id, role, full_name")
                .eq("auth_user_id", user.id)
                .maybeSingle();

            if (dbUser) {
                orgId = dbUser.org_id || "";
                role = dbUser.role || role;
                fullName = dbUser.full_name || fullName;
            }
        }

        if (!orgId) {
            const response = NextResponse.json(
                { error: "User is missing required organization context" },
                { status: 400 }
            );
            return withCors(request, response);
        }

        const token = await signToken({
            userId: user.id,
            orgId,
            email: user.email || "",
            role,
            fullName,
        });

        const redirectTo = getRoleRedirect(role);

        const response = NextResponse.json(
            { success: true, role, redirectTo },
            { status: 200 }
        );

        const isProd = process.env.NODE_ENV === "production";

        response.cookies.set("vami_token", token, {
            httpOnly: true,
            secure: isProd,
            sameSite: "lax",
            path: "/",
            maxAge: 60 * 60 * 24,
        });

        return withCors(request, response);
    } catch (error) {
        console.error("Login error:", error);
        const response = NextResponse.json(
            { error: "Internal server error" },
            { status: 500 }
        );
        return withCors(request, response);
    }
}

