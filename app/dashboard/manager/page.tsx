import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { verifyToken } from "@/lib/auth";
import { ROLES } from "@/lib/constants";
import { LogoutButton } from "@/components/shared/LogoutButton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

function getCurrentShift(): { label: string; hours: string; color: string } {
    const hour = new Date().getHours();
    if (hour >= 6 && hour < 14) return { label: "Morning", hours: "06:00 – 14:00", color: "bg-amber-500/15 text-amber-400 border-amber-500/30" };
    if (hour >= 14 && hour < 22) return { label: "Afternoon", hours: "14:00 – 22:00", color: "bg-blue-500/15 text-blue-400 border-blue-500/30" };
    return { label: "Night", hours: "22:00 – 06:00", color: "bg-violet-500/15 text-violet-400 border-violet-500/30" };
}

function getGreeting(): string {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 17) return "Good afternoon";
    return "Good evening";
}

export default async function ManagerDashboardPage() {
    const cookieStore = cookies();
    const token = cookieStore.get("vami_token")?.value;
    const payload = token ? await verifyToken(token) : null;

    if (!payload) redirect("/login");
    if (payload.role !== ROLES.BRANCH_MANAGER) redirect("/dashboard");

    const shift = getCurrentShift();
    const greeting = getGreeting();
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
                <div className="mx-auto max-w-5xl px-4 md:px-8 h-14 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <span className="text-sm font-semibold tracking-tight text-primary">VAMI</span>
                        <span className="text-border/60 select-none">·</span>
                        <span className="text-xs text-muted-foreground">Branch Manager</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <span className="text-xs text-muted-foreground hidden sm:block">{payload.email}</span>
                        <LogoutButton />
                    </div>
                </div>
            </header>

            <main className="mx-auto max-w-5xl px-4 md:px-8 py-8 space-y-8">
                {/* Hero header */}
                <section className="space-y-1">
                    <p className="text-xs font-medium text-muted-foreground">{today}</p>
                    <h1 className="text-2xl md:text-3xl font-semibold tracking-tight">
                        {greeting}, {payload.fullName.split(" ")[0]}
                    </h1>
                    <div className="flex items-center gap-2 flex-wrap pt-1">
                        <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${shift.color}`}>
                            <span className="size-1.5 rounded-full bg-current" />
                            {shift.label} shift · {shift.hours}
                        </span>
                        <Badge variant="outline" className="text-xs">
                            Pump linked to your account
                        </Badge>
                    </div>
                </section>

                {/* Today's submission status */}
                <section>
                    <h2 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-3">
                        Today&apos;s submission status
                    </h2>
                    <div className="grid gap-3 sm:grid-cols-2">
                        <div className="rounded-xl border border-border/60 bg-card/60 p-4 flex items-start gap-4">
                            <div className="mt-0.5 size-8 rounded-lg bg-amber-500/10 flex items-center justify-center shrink-0">
                                <svg className="size-4 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
                                </svg>
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium">Fuel inventory</p>
                                <p className="text-xs text-muted-foreground mt-0.5">Not submitted yet for today</p>
                                <Button size="sm" className="mt-3 h-7 text-xs" disabled>
                                    Submit fuel data
                                    <span className="ml-1.5 text-[10px] opacity-60">(soon)</span>
                                </Button>
                            </div>
                        </div>

                        <div className="rounded-xl border border-border/60 bg-card/60 p-4 flex items-start gap-4">
                            <div className="mt-0.5 size-8 rounded-lg bg-green-500/10 flex items-center justify-center shrink-0">
                                <svg className="size-4 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0 1 15.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 0 1 3 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 0 0-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 0 1-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 0 0 3 15h-.75M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm3 0h.008v.008H18V10.5Zm-12 0h.008v.008H6V10.5Z" />
                                </svg>
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium">Cash sheet</p>
                                <p className="text-xs text-muted-foreground mt-0.5">Shift cash not reconciled yet</p>
                                <Button size="sm" variant="outline" className="mt-3 h-7 text-xs" disabled>
                                    Submit cash sheet
                                    <span className="ml-1.5 text-[10px] opacity-60">(soon)</span>
                                </Button>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Quick reference */}
                <section>
                    <h2 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-3">
                        Shift checklist
                    </h2>
                    <div className="rounded-xl border border-border/60 bg-card/60 divide-y divide-border/40">
                        {[
                            { task: "Record opening dip reading for all tanks", category: "Fuel", done: false },
                            { task: "Note any stock received (delivery notes)", category: "Fuel", done: false },
                            { task: "Record closing dip at end of shift", category: "Fuel", done: false },
                            { task: "Reconcile POS totals — card, UPI, and cash", category: "Cash", done: false },
                            { task: "Count physical cash and match to expected closing", category: "Cash", done: false },
                            { task: "Prepare cash bag for bank deposit before 08:00", category: "Cash", done: false },
                        ].map((item, i) => (
                            <div key={i} className="flex items-start gap-3 px-4 py-3">
                                <div className={`mt-0.5 size-4 rounded shrink-0 border ${item.done ? "bg-primary border-primary" : "border-border/60"}`} />
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm">{item.task}</p>
                                </div>
                                <span className={`text-[10px] font-medium rounded-full px-2 py-0.5 shrink-0 ${item.category === "Fuel"
                                    ? "bg-amber-500/10 text-amber-400"
                                    : "bg-green-500/10 text-green-400"
                                    }`}>
                                    {item.category}
                                </span>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Alert thresholds info */}
                <section>
                    <h2 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-3">
                        Key thresholds to watch
                    </h2>
                    <div className="grid gap-3 sm:grid-cols-3">
                        <div className="rounded-xl border border-border/60 bg-card/60 p-4 space-y-1">
                            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Shrinkage limit</p>
                            <p className="text-xl font-semibold tabular-nums">0.5%</p>
                            <p className="text-xs text-muted-foreground">Alert fires if fuel shrinkage exceeds this</p>
                        </div>
                        <div className="rounded-xl border border-border/60 bg-card/60 p-4 space-y-1">
                            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Submit by</p>
                            <p className="text-xl font-semibold tabular-nums">20:30</p>
                            <p className="text-xs text-muted-foreground">Late-submission alert sent after this time</p>
                        </div>
                        <div className="rounded-xl border border-border/60 bg-card/60 p-4 space-y-1">
                            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Bank deposit</p>
                            <p className="text-xl font-semibold tabular-nums">08:00</p>
                            <p className="text-xs text-muted-foreground">Cash must be deposited by next morning</p>
                        </div>
                    </div>
                </section>

                {/* Help */}
                <section className="rounded-xl border border-dashed border-border/50 p-4">
                    <p className="text-xs text-muted-foreground">
                        Need to correct an entry?{" "}
                        <span className="text-foreground font-medium">Raise an edit request</span> — your pump owner will review it.
                        Direct deletion is not allowed. Contact your owner or{" "}
                        <span className="text-primary">support@vami.app</span> if you need help.
                    </p>
                </section>
            </main>
        </div>
    );
}
