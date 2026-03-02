import { SignJWT, jwtVerify } from "jose";
import { config } from "./config";

export interface JWTPayload {
    userId: string;
    orgId: string;
    email: string;
    role: string;
    fullName: string;
    [key: string]: unknown;
}

const secretKey = new TextEncoder().encode(config.jwt.secret);

export async function signToken(payload: JWTPayload): Promise<string> {
    return new SignJWT(payload)
        .setProtectedHeader({ alg: "HS256" })
        .setIssuedAt()
        .setExpirationTime(config.jwt.expiry)
        .sign(secretKey);
}

export async function verifyToken(token: string): Promise<JWTPayload | null> {
    try {
        const { payload } = await jwtVerify(token, secretKey);
        return payload as JWTPayload;
    } catch {
        return null;
    }
}

export function getTokenFromRequest(request: Request): string | null {
    const authHeader = request.headers.get("authorization");
    if (authHeader?.startsWith("Bearer ")) {
        return authHeader.substring(7);
    }

    const cookieHeader = request.headers.get("cookie");
    if (cookieHeader) {
        const cookies = Object.fromEntries(
            cookieHeader.split(";").map((c) => {
                const [key, ...val] = c.trim().split("=");
                return [key, val.join("=")];
            })
        );
        return cookies["vami_token"] || null;
    }

    return null;
}

export async function authenticateRequest(request: Request): Promise<JWTPayload | null> {
    const token = getTokenFromRequest(request);
    if (!token) return null;
    return await verifyToken(token);
}
