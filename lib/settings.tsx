// Central place for app-wide configuration & Supabase helpers

import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || "";

export const settings = {
    supabase: {
        url: SUPABASE_URL,
        anonKey: SUPABASE_ANON_KEY,
        serviceRoleKey: SUPABASE_SERVICE_ROLE_KEY,
    },
    app: {
        url: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
        jwtSecret:
            process.env.JWT_SECRET ||
            "fallback-secret-change-in-production",
    },
};

export function createAnonSupabaseClient(): SupabaseClient {
    if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
        throw new Error("Supabase anon URL/key env vars are missing.");
    }
    return createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
}

export function createServiceSupabaseClient(): SupabaseClient {
    if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
        throw new Error("Supabase service role URL/key env vars are missing.");
    }
    return createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);
}

