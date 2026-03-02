"use client";

import { Suspense } from "react";
import { DashboardSidebar, type DashboardShellUser } from "./DashboardSidebar";

interface DashboardShellProps {
    user: DashboardShellUser;
    children: React.ReactNode;
}

function SidebarFallback() {
    return (
        <aside className="flex h-full w-56 flex-col border-r border-sidebar-border bg-sidebar">
            <div className="flex h-14 items-center gap-2 border-b border-sidebar-border px-4">
                <div className="h-8 w-8 rounded-lg bg-muted animate-pulse" />
                <div className="h-4 w-16 rounded bg-muted animate-pulse" />
            </div>
            <div className="flex-1 p-2 space-y-2">
                {[1, 2, 3].map((i) => (
                    <div
                        key={i}
                        className="h-10 rounded-lg bg-muted/50 animate-pulse"
                    />
                ))}
            </div>
        </aside>
    );
}

export function DashboardShell({ user, children }: DashboardShellProps) {
    return (
        <div className="flex h-svh w-full bg-background">
            <Suspense fallback={<SidebarFallback />}>
                <DashboardSidebar user={user} />
            </Suspense>
            <main className="flex-1 overflow-auto">{children}</main>
        </div>
    );
}
