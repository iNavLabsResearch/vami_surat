import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { verifyToken } from "@/lib/auth";
import { ROLES } from "@/lib/constants";
import { LogoutButton } from "@/components/shared/LogoutButton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default async function OwnerDashboardPage() {
    const cookieStore = cookies();
    const token = cookieStore.get("vami_token")?.value;
    const payload = token ? await verifyToken(token) : null;

    if (!payload) redirect("/login");
    if (payload.role !== ROLES.PUMP_OWNER) redirect("/dashboard");

    const today = new Date().toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
    });

    return (
        <div className="min-h-screen bg-background text-foreground">
            {/* Top bar */}
            <header className="sticky top-0 z-10 border-b border-border/60 bg-background/80 backdrop-blur-sm">
                <div className="mx-auto max-w-6xl px-4 md:px-8 h-14 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <span className="text-sm font-semibold tracking-tight text-primary">VAMI</span>
                        <span className="text-border/60 select-none">·</span>
                        <span className="text-xs text-muted-foreground">Organisation Owner</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <span className="text-xs text-muted-foreground hidden sm:block">{payload.email}</span>
                        <LogoutButton />
                    </div>
                </div>
            </header>

            <main className="mx-auto max-w-6xl px-4 md:px-8 py-8 space-y-8">
                {/* Hero header */}
                <section className="space-y-1">
                    <p className="text-xs font-medium text-muted-foreground">{today}</p>
                    <h1 className="text-2xl md:text-3xl font-semibold tracking-tight">
                        Network overview
                    </h1>
                    <p className="text-sm text-muted-foreground max-w-xl">
                        Monitor all your pump locations, fuel health, and cash status in one place.
                    </p>
                </section>

                {/* Summary stats */}
                <section>
                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                        {[
                            {
                                label: "Active pumps",
                                value: "—",
                                sub: "across your network",
                                icon: (
                                    <svg className="size-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                                    </svg>
                                ),
                            },
                            {
                                label: "Branch managers",
                                value: "—",
                                sub: "assigned to shifts",
                                icon: (
                                    <svg className="size-4 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z" />
                                    </svg>
                                ),
                            },
                            {
                                label: "Pending submissions",
                                value: "—",
                                sub: "fuel or cash awaiting",
                                icon: (
                                    <svg className="size-4 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                                    </svg>
                                ),
                            },
                            {
                                label: "Edit requests",
                                value: "—",
                                sub: "pending your review",
                                icon: (
                                    <svg className="size-4 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125" />
                                    </svg>
                                ),
                            },
                        ].map((stat) => (
                            <div key={stat.label} className="rounded-xl border border-border/60 bg-card/60 p-4">
                                <div className="flex items-center justify-between mb-3">
                                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">{stat.label}</p>
                                    <div className="size-7 rounded-lg bg-muted/60 flex items-center justify-center">
                                        {stat.icon}
                                    </div>
                                </div>
                                <p className="text-2xl font-semibold tabular-nums">{stat.value}</p>
                                <p className="text-xs text-muted-foreground mt-1">{stat.sub}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Pump health grid */}
                <section>
                    <div className="flex items-center justify-between mb-3">
                        <h2 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                            Pump locations · today
                        </h2>
                        <Button size="sm" variant="outline" className="h-7 text-xs" disabled>
                            Manage pumps
                        </Button>
                    </div>
                    <div className="rounded-xl border border-border/60 bg-card/60 p-6 text-center space-y-2">
                        <div className="size-10 rounded-full bg-muted/40 flex items-center justify-center mx-auto">
                            <svg className="size-5 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                            </svg>
                        </div>
                        <p className="text-sm font-medium">No pumps set up yet</p>
                        <p className="text-xs text-muted-foreground max-w-xs mx-auto">
                            Your pump locations and their daily fuel and cash status will appear here once set up.
                        </p>
                        <Button size="sm" className="mt-2" disabled>
                            Add first pump location
                        </Button>
                    </div>
                </section>

                {/* Two-column: Alerts + Edit requests */}
                <div className="grid gap-6 lg:grid-cols-2">
                    {/* Alerts */}
                    <section>
                        <h2 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-3">
                            Active alerts
                        </h2>
                        <div className="rounded-xl border border-border/60 bg-card/60 divide-y divide-border/40">
                            <div className="px-4 py-3 flex items-center gap-3">
                                <div className="size-7 rounded-lg bg-amber-500/10 flex items-center justify-center shrink-0">
                                    <svg className="size-3.5 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-xs font-medium">Evaporation alerts</p>
                                    <p className="text-[11px] text-muted-foreground">Fires when shrinkage &gt; 0.5%</p>
                                </div>
                                <Badge variant="outline" className="ml-auto text-[10px]">0 today</Badge>
                            </div>
                            <div className="px-4 py-3 flex items-center gap-3">
                                <div className="size-7 rounded-lg bg-red-500/10 flex items-center justify-center shrink-0">
                                    <svg className="size-3.5 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-xs font-medium">Late submissions</p>
                                    <p className="text-[11px] text-muted-foreground">Managers who missed 20:30 cutoff</p>
                                </div>
                                <Badge variant="outline" className="ml-auto text-[10px]">0 today</Badge>
                            </div>
                            <div className="px-4 py-3 flex items-center gap-3">
                                <div className="size-7 rounded-lg bg-blue-500/10 flex items-center justify-center shrink-0">
                                    <svg className="size-3.5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0 1 15.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 0 1 3 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 0 0-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 0 1-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 0 0 3 15h-.75M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm3 0h.008v.008H18V10.5Zm-12 0h.008v.008H6V10.5Z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-xs font-medium">Bank deposits pending</p>
                                    <p className="text-[11px] text-muted-foreground">Cash not deposited by 08:00</p>
                                </div>
                                <Badge variant="outline" className="ml-auto text-[10px]">0 today</Badge>
                            </div>
                        </div>
                    </section>

                    {/* Edit requests */}
                    <section>
                        <h2 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-3">
                            Edit requests · pending approval
                        </h2>
                        <div className="rounded-xl border border-border/60 bg-card/60 p-5 flex flex-col items-center text-center gap-2">
                            <div className="size-9 rounded-full bg-muted/40 flex items-center justify-center">
                                <svg className="size-4 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125" />
                                </svg>
                            </div>
                            <p className="text-sm font-medium">No pending edit requests</p>
                            <p className="text-xs text-muted-foreground">
                                When a manager raises a correction request, it will appear here for your review.
                            </p>
                        </div>
                    </section>
                </div>

                {/* Quick actions */}
                <section>
                    <h2 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-3">
                        Quick actions
                    </h2>
                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                        {[
                            { label: "Add pump location", desc: "Register a new station" },
                            { label: "Add branch manager", desc: "Assign staff to a shift" },
                            { label: "View fuel records", desc: "Browse and filter entries" },
                            { label: "View cash records", desc: "Track shifts and deposits" },
                        ].map((action) => (
                            <button
                                key={action.label}
                                disabled
                                className="rounded-xl border border-border/60 bg-card/60 p-4 text-left space-y-1 opacity-60 cursor-not-allowed"
                            >
                                <p className="text-sm font-medium">{action.label}</p>
                                <p className="text-xs text-muted-foreground">{action.desc}</p>
                                <p className="text-[10px] text-primary/60 font-medium">Coming soon</p>
                            </button>
                        ))}
                    </div>
                </section>
            </main>
        </div>
    );
}
