"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, MapPin, Bell } from "lucide-react";
import { cn } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";
import { LogoutButton } from "@/components/shared/LogoutButton";
import { ROLES } from "@/lib/constants";

export interface DashboardShellUser {
    email: string;
    fullName: string;
    role: string;
}

const OWNER_NAV = [
    { href: "/dashboard/owner", label: "Overview", icon: LayoutDashboard },
    { href: "/dashboard/owner?tab=pumps", label: "Pump locations", icon: MapPin },
    { href: "/dashboard/owner?tab=alerts", label: "Alerts", icon: Bell },
];

const MANAGER_NAV = [
    { href: "/dashboard/manager", label: "Overview", icon: LayoutDashboard },
    { href: "/dashboard/manager?tab=shift", label: "My shift", icon: MapPin },
    { href: "/dashboard/manager?tab=alerts", label: "Alerts", icon: Bell },
];

function getRoleLabel(role: string): string {
    if (role === ROLES.PUMP_OWNER) return "Pumps Owner";
    if (role === ROLES.BRANCH_MANAGER) return "Branch Manager";
    return "User";
}

export function DashboardSidebar({ user }: { user: DashboardShellUser }) {
    const pathname = usePathname();
    const nav = user.role === ROLES.PUMP_OWNER ? OWNER_NAV : MANAGER_NAV;

    return (
        <aside className="flex h-full w-56 flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground">
            <div className="flex h-14 shrink-0 items-center gap-2 border-b border-sidebar-border px-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                    <span className="text-sm font-bold text-primary">V</span>
                </div>
                <span className="font-semibold tracking-tight">VAMI</span>
            </div>
            <nav className="flex-1 space-y-0.5 overflow-auto p-2">
                {nav.map((item) => {
                    const Icon = item.icon;
                    const isActive = pathname === item.href.split("?")[0];
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                                isActive &&
                                    "bg-sidebar-accent/80 text-sidebar-primary border-l-2 border-primary pl-[10px]"
                            )}
                        >
                            <Icon className="h-4 w-4 shrink-0" />
                            {item.label}
                        </Link>
                    );
                })}
            </nav>
            <Separator />
            <div className="shrink-0 p-2">
                <div className="rounded-lg bg-sidebar-accent/50 px-3 py-2">
                    <p className="text-xs font-medium text-sidebar-foreground truncate">
                        {user.fullName || "User"}
                    </p>
                    <p className="text-[11px] text-muted-foreground truncate">
                        {user.email}
                    </p>
                    <p className="mt-1 text-[10px] font-medium uppercase tracking-wide text-amber-500/90">
                        {getRoleLabel(user.role)}
                    </p>
                </div>
                <div className="mt-2 flex items-center gap-1">
                    <LogoutButton />
                </div>
            </div>
        </aside>
    );
}
