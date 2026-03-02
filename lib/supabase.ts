import { createClient } from "@supabase/supabase-js";
import { config } from "./config";

// Browser client (uses anon key)
export function createBrowserClient() {
    return createClient(config.supabase.url, config.supabase.anonKey);
}

// Server client (uses service role for admin operations)
export function createServerClient() {
    return createClient(config.supabase.url, config.supabase.serviceRoleKey, {
        auth: {
            autoRefreshToken: false,
            persistSession: false,
        },
    });
}

// Singleton browser client
let browserClient: ReturnType<typeof createBrowserClient> | null = null;

export function getSupabaseBrowserClient() {
    if (!browserClient) {
        browserClient = createBrowserClient();
    }
    return browserClient;
}
