"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { StatCard } from "@/components/dashboard/StatCard";
import { OrganisationsTab, type OrgRow } from "./OrganisationsTab";
import {
    Building2,
    Users,
    MapPin,
    FileText,
    DollarSign,
    Search,
    Bell,
} from "lucide-react";

interface AdminDashboardProps {
    orgs: OrgRow[];
    totalOrgs: number;
    activeOrgs: number;
}

const OVERVIEW_STATS = [
    {
        key: "orgs",
        label: "Total orgs",
        icon: <Building2 className="h-4 w-4 text-primary" />,
    },
    {
        key: "users",
        label: "Total users",
        value: "—" as const,
        sub: "across all orgs",
        icon: <Users className="h-4 w-4 text-blue-400" />,
    },
    {
        key: "pumps",
        label: "Active pump locations",
        value: "—" as const,
        sub: "across all orgs",
        icon: <MapPin className="h-4 w-4 text-green-400" />,
    },
    {
        key: "records",
        label: "Today's records",
        value: "—" as const,
        sub: "fuel + cash entries",
        icon: <FileText className="h-4 w-4 text-amber-400" />,
    },
];

const ADMIN_CONTROLS = [
    {
        title: "User management",
        desc: "View all users across every organisation. Deactivate or change roles.",
        icon: Users,
    },
    {
        title: "Pump locations",
        desc: "Browse all registered pump locations. View activity and health.",
        icon: MapPin,
    },
    {
        title: "Fuel records",
        desc: "Inspect all fuel inventory records across the platform.",
        icon: FileText,
    },
    {
        title: "Cash records",
        desc: "View all cash sheet records. Check reconciliation status.",
        icon: DollarSign,
    },
    {
        title: "Audit logs",
        desc: "Full tamper-evident trail of all writes, edits, and logins.",
        icon: Search,
    },
    {
        title: "Platform alerts",
        desc: "Cross-org shrinkage spikes, late submissions, and anomalies.",
        icon: Bell,
    },
];

export function AdminDashboard({
    orgs,
    totalOrgs,
    activeOrgs,
}: AdminDashboardProps) {
    const searchParams = useSearchParams();
    const tab = searchParams.get("tab") || "overview";

    return (
        <div className="p-6 md:p-8">
            <div className="mb-6">
                <p className="text-xs font-semibold uppercase tracking-wide text-amber-500/90">
                    Control room
                </p>
                <h1 className="mt-1 text-2xl font-semibold tracking-tight md:text-3xl">
                    VAMI admin dashboard
                </h1>
                <p className="mt-1 max-w-xl text-sm text-muted-foreground">
                    Manage pilot customers, monitor the platform, and shape how
                    VAMI evolves. Role-based access controls what you see.
                </p>
            </div>

            <Tabs value={tab} className="space-y-6">
                <TabsList className="inline-flex h-11 rounded-lg bg-muted/60 p-1">
                    <TabsTrigger
                        value="overview"
                        className="rounded-md px-4 data-[state=active]:bg-background data-[state=active]:shadow-sm"
                        asChild
                    >
                        <Link href="/admin?tab=overview">Overview</Link>
                    </TabsTrigger>
                    <TabsTrigger
                        value="organisations"
                        className="rounded-md px-4 data-[state=active]:bg-background data-[state=active]:shadow-sm"
                        asChild
                    >
                        <Link href="/admin?tab=organisations">Organisations</Link>
                    </TabsTrigger>
                    <TabsTrigger
                        value="controls"
                        className="rounded-md px-4 data-[state=active]:bg-background data-[state=active]:shadow-sm"
                        asChild
                    >
                        <Link href="/admin?tab=controls">Admin Controls</Link>
                    </TabsTrigger>
                    <TabsTrigger
                        value="alerts"
                        className="rounded-md px-4 data-[state=active]:bg-background data-[state=active]:shadow-sm"
                        asChild
                    >
                        <Link href="/admin?tab=alerts">Alerts</Link>
                    </TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="mt-0 space-y-6">
                    <section>
                        <h2 className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                            Platform overview
                        </h2>
                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                            <StatCard
                                label={OVERVIEW_STATS[0].label}
                                value={totalOrgs}
                                sub={`${activeOrgs} active`}
                                icon={OVERVIEW_STATS[0].icon}
                            />
                            <StatCard
                                label={OVERVIEW_STATS[1].label}
                                value="—"
                                sub="across all orgs"
                                icon={OVERVIEW_STATS[1].icon}
                            />
                            <StatCard
                                label={OVERVIEW_STATS[2].label}
                                value="—"
                                sub="across all orgs"
                                icon={OVERVIEW_STATS[2].icon}
                            />
                            <StatCard
                                label={OVERVIEW_STATS[3].label}
                                value="—"
                                sub="fuel + cash entries"
                                icon={OVERVIEW_STATS[3].icon}
                            />
                        </div>
                    </section>
                    <section>
                        <h2 className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                            Quick links
                        </h2>
                        <p className="text-sm text-muted-foreground">
                            Use the Organisations tab to add and manage customer
                            orgs. Admin Controls and Alerts are available in
                            their tabs.
                        </p>
                    </section>
                </TabsContent>

                <TabsContent value="organisations" className="mt-0">
                    <OrganisationsTab initialOrgs={orgs} />
                </TabsContent>

                <TabsContent value="controls" className="mt-0 space-y-6">
                    <section>
                        <h2 className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                            Admin controls
                        </h2>
                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            {ADMIN_CONTROLS.map((item) => {
                                const Icon = item.icon;
                                return (
                                    <Card
                                        key={item.title}
                                        className="rounded-xl border-border/60 opacity-90 transition-opacity hover:opacity-100"
                                    >
                                        <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
                                            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-muted/60">
                                                <Icon className="h-4 w-4 text-muted-foreground" />
                                            </div>
                                            <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
                                                Coming soon
                                            </span>
                                        </CardHeader>
                                        <CardContent>
                                            <p className="text-sm font-medium">
                                                {item.title}
                                            </p>
                                            <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                                                {item.desc}
                                            </p>
                                        </CardContent>
                                    </Card>
                                );
                            })}
                        </div>
                    </section>
                </TabsContent>

                <TabsContent value="alerts" className="mt-0 space-y-6">
                    <section>
                        <h2 className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                            Platform alerts · last 24 h
                        </h2>
                        <Card className="rounded-xl border-border/60">
                            <CardContent className="flex flex-col items-center justify-center py-12 text-center">
                                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted/50">
                                    <Bell className="h-6 w-6 text-muted-foreground" />
                                </div>
                                <p className="mt-3 text-sm font-medium">
                                    No alerts in the last 24 hours
                                </p>
                                <p className="mt-1 max-w-sm text-xs text-muted-foreground">
                                    Cross-org evaporation spikes, late
                                    submissions, and anomalies will surface
                                    here.
                                </p>
                            </CardContent>
                        </Card>
                    </section>
                    <section>
                        <h2 className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                            Recent audit log
                        </h2>
                        <Card className="rounded-xl border-border/60">
                            <CardContent className="flex flex-col items-center justify-center py-12 text-center">
                                <p className="text-sm font-medium">
                                    Audit trail empty
                                </p>
                                <p className="mt-1 text-xs text-muted-foreground">
                                    Every create, update, and approval action
                                    across the platform will be logged here.
                                </p>
                            </CardContent>
                        </Card>
                    </section>
                </TabsContent>
            </Tabs>
        </div>
    );
}
