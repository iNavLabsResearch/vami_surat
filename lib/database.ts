import { createServerClient } from "./supabase";
import type { Organization, User } from "@/types";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const mapOrganization = (row: any): Organization => ({
    id: row.id,
    name: row.name,
    email: row.email ?? undefined,
    phone: row.phone ?? undefined,
    address: row.address ?? undefined,
    city: row.city ?? undefined,
    state: row.state ?? undefined,
    gstNumber: row.gst_number ?? undefined,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    isActive: row.is_active,
});

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const mapUser = (row: any): User => ({
    id: row.id,
    authUserId: row.auth_user_id ?? undefined,
    orgId: row.org_id,
    email: row.email,
    role: row.role,
    fullName: row.full_name ?? undefined,
    phone: row.phone ?? undefined,
    lastLogin: row.last_login ?? undefined,
    isActive: row.is_active,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
});

export const OrganizationRepository = {
    async listAll(): Promise<Organization[]> {
        const supabase = createServerClient();
        const { data, error } = await supabase
            .from("organizations")
            .select("*")
            .order("created_at", { ascending: false });
        if (error) throw error;
        return (data ?? []).map(mapOrganization);
    },

    async listById(id: string): Promise<Organization | null> {
        const supabase = createServerClient();
        const { data, error } = await supabase
            .from("organizations")
            .select("*")
            .eq("id", id)
            .single();
        if (error && error.code !== "PGRST116") throw error;
        return data ? mapOrganization(data) : null;
    },

    async create(input: {
        name: string;
        email?: string;
        phone?: string;
        address?: string;
        city?: string;
        state?: string;
        gstNumber?: string;
    }): Promise<Organization> {
        const supabase = createServerClient();
        const { data, error } = await supabase
            .from("organizations")
            .insert({
                name: input.name,
                email: input.email ?? null,
                phone: input.phone ?? null,
                address: input.address ?? null,
                city: input.city ?? null,
                state: input.state ?? null,
                gst_number: input.gstNumber ?? null,
            })
            .select("*")
            .single();
        if (error) throw error;
        return mapOrganization(data);
    },
};

export const UserRepository = {
    async listByOrg(orgId: string): Promise<User[]> {
        const supabase = createServerClient();
        const { data, error } = await supabase
            .from("users")
            .select("*")
            .eq("org_id", orgId)
            .order("created_at", { ascending: false });
        if (error) throw error;
        return (data ?? []).map(mapUser);
    },
};

