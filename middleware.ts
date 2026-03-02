import { NextRequest, NextResponse } from "next/server";
import { verifyToken } from "@/lib/auth";
import { ROLES } from "@/lib/constants";

const loginRoutes = ["/login", "/login/admin"];

const publicRoutes = [
    "/login",
    "/login/admin",
    "/register",
    "/forgot-password",
    "/api/auth/login",
    "/api/auth/register",
    "/api/auth/refresh",
    "/api/health",
];

const cronRoutes = [
    "/api/cron/evaporation-check",
    "/api/cron/late-submission-alert",
    "/api/cron/daily-digest",
];

function getRoleDashboard(role: string): string {
    if (role === ROLES.SOFTWARE_OWNER) return "/admin";
    if (role === ROLES.PUMP_OWNER) return "/dashboard/owner";
    return "/dashboard/manager";
}

export async function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;

    // Allow cron jobs (Vercel sends Authorization header)
    if (cronRoutes.some((route) => pathname.startsWith(route))) {
        const authHeader = request.headers.get("authorization");
        if (authHeader === `Bearer ${process.env.CRON_SECRET}`) {
            return NextResponse.next();
        }
        if (process.env.NODE_ENV === "development") {
            return NextResponse.next();
        }
    }

    // If user is already logged in and visits a login page, send them to their dashboard
    if (loginRoutes.some((route) => pathname.startsWith(route))) {
        const token = request.cookies.get("vami_token")?.value;
        if (token) {
            const payload = await verifyToken(token);
            if (payload) {
                return NextResponse.redirect(
                    new URL(getRoleDashboard(payload.role), request.url)
                );
            }
        }
        return NextResponse.next();
    }

    // Allow public routes
    if (publicRoutes.some((route) => pathname.startsWith(route))) {
        return NextResponse.next();
    }

    // Allow static files, Next.js internals
    if (
        pathname.startsWith("/_next") ||
        pathname.startsWith("/api/_next") ||
        pathname.includes(".") ||
        pathname === "/"
    ) {
        return NextResponse.next();
    }

    // Check auth token in cookie
    const token = request.cookies.get("vami_token")?.value;

    if (!token) {
        if (pathname.startsWith("/api/")) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }
        return NextResponse.redirect(new URL("/login", request.url));
    }

    const payload = await verifyToken(token);
    if (!payload) {
        if (pathname.startsWith("/api/")) {
            return NextResponse.json(
                { error: "Invalid or expired token" },
                { status: 401 }
            );
        }
        const response = NextResponse.redirect(new URL("/login", request.url));
        response.cookies.delete("vami_token");
        return response;
    }

    // Restrict admin area to software owner
    if (pathname.startsWith("/admin") && payload.role !== ROLES.SOFTWARE_OWNER) {
        if (pathname.startsWith("/api/")) {
            return NextResponse.json({ error: "Forbidden" }, { status: 403 });
        }
        return NextResponse.redirect(new URL("/dashboard", request.url));
    }

    // Add user info to headers for API routes
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("x-user-id", payload.userId);
    requestHeaders.set("x-org-id", payload.orgId);
    requestHeaders.set("x-user-role", payload.role);
    requestHeaders.set("x-user-email", payload.email);
    requestHeaders.set("x-user-name", payload.fullName);

    return NextResponse.next({ request: { headers: requestHeaders } });
}

export const config = {
    matcher: [
        "/((?!_next/static|_next/image|favicon.ico).*)",
    ],
};
