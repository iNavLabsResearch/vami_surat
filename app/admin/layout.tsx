import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { verifyToken } from "@/lib/auth";
import { ROLES } from "@/lib/constants";
import { AdminShell } from "@/components/dashboard/AdminShell";

export default async function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const cookieStore = cookies();
    const token = cookieStore.get("vami_token")?.value;
    const payload = token ? await verifyToken(token) : null;

    if (!payload) redirect("/login");
    if (payload.role !== ROLES.SOFTWARE_OWNER) redirect("/dashboard");

    return (
        <AdminShell
            user={{
                email: payload.email,
                fullName: payload.fullName,
                role: payload.role,
            }}
        >
            {children}
        </AdminShell>
    );
}
