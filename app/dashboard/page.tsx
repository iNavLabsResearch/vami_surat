import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { verifyToken } from "@/lib/auth";
import { ROLES } from "@/lib/constants";

export default async function DashboardPage() {
    const cookieStore = cookies();
    const token = cookieStore.get("vami_token")?.value;
    const payload = token ? await verifyToken(token) : null;

    if (!payload) {
        redirect("/login");
    }

    if (payload.role === ROLES.SOFTWARE_OWNER) {
        redirect("/admin");
    }

    if (payload.role === ROLES.PUMP_OWNER) {
        redirect("/dashboard/owner");
    }

    redirect("/dashboard/manager");
}

