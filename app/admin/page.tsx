import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { verifyToken } from "@/lib/auth";
import { ROLES } from "@/lib/constants";
import { OrganizationRepository } from "@/lib/database";
import { AdminDashboard } from "./AdminDashboard";
import { AdminDashboardSkeleton } from "./AdminDashboardSkeleton";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
    const cookieStore = cookies();
    const token = cookieStore.get("vami_token")?.value;
    const payload = token ? await verifyToken(token) : null;

    if (!payload) redirect("/login");
    if (payload.role !== ROLES.SOFTWARE_OWNER) redirect("/dashboard");

    let orgs: Awaited<ReturnType<typeof OrganizationRepository.listAll>> = [];
    try {
        orgs = await OrganizationRepository.listAll();
    } catch {
        // render with empty list if DB unreachable
    }

    // Exclude the software owner's own organisation from the list
    const softwareOwnerOrgId = payload.orgId;
    const customerOrgs = orgs.filter((o) => o.id !== softwareOwnerOrgId);
    const activeOrgs = customerOrgs.filter((o) => o.isActive).length;

    const orgRows = customerOrgs.map((o) => ({
        id: o.id,
        name: o.name,
        email: o.email,
        city: o.city,
        state: o.state,
        isActive: o.isActive,
        createdAt: o.createdAt,
    }));

    return (
        <Suspense fallback={<AdminDashboardSkeleton />}>
            <AdminDashboard
                orgs={orgRows}
                totalOrgs={customerOrgs.length}
                activeOrgs={activeOrgs}
            />
        </Suspense>
    );
}
