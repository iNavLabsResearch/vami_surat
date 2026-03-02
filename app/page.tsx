"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ShieldCheck, Droplets, WalletCards, Clock3, Users } from "lucide-react";
import { motion } from "framer-motion";

const fadeInUp = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0 },
};

const fadeIn = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
};

export default function Home() {
    return (
        <main className="min-h-screen bg-background text-foreground">
            <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col px-4 pt-2 pb-10 md:px-8 md:pt-4 md:pb-16 space-y-20 md:space-y-24">
                <div className="pointer-events-none absolute inset-0 -z-10 opacity-70">
                    <div className="from-primary/20 to-background absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))]" />
                </div>

                <header className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                        <div className="h-9 w-9 rounded-lg bg-primary/10 ring-1 ring-primary/40 flex items-center justify-center text-xs font-semibold text-primary">
                            V
                        </div>
                        <div>
                            <p className="text-sm font-semibold tracking-tight">
                                VAMI
                            </p>
                            <p className="text-xs text-muted-foreground">
                                Gas Station Management
                            </p>
                        </div>
                    </div>
                    <nav className="hidden md:flex items-center gap-6 text-xs text-muted-foreground">
                        <Link href="#features" className="hover:text-foreground">
                            Features
                        </Link>
                        <Link href="#roles" className="hover:text-foreground">
                            Roles &amp; access
                        </Link>
                        <Link href="#contact" className="hover:text-foreground">
                            Pricing &amp; contact
                        </Link>
                    </nav>
                    <div className="flex items-center gap-3">
                        <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
                            <Link href="#contact">Talk to us</Link>
                        </Button>
                        <Link
                            href="/login"
                            className="text-xs font-medium text-muted-foreground hover:text-foreground"
                        >
                            Login
                        </Link>
                        <Button asChild size="sm">
                            <Link href="/login">Open Dashboard</Link>
                        </Button>
                    </div>
                </header>

                <motion.section
                    className="mt-14 md:mt-20 grid gap-10 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:items-center"
                    initial="hidden"
                    animate="visible"
                    variants={fadeInUp}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                >
                    <div className="space-y-6">
                        <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs text-primary">
                            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                            Multi-tenant SaaS for modern fuel networks
                        </div>
                        <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight">
                            Real‑time control for every{" "}
                            <span className="text-primary">pump, shift &amp; rupee</span>.
                        </h1>
                        <p className="max-w-xl text-sm md:text-base text-muted-foreground">
                            Built for Indian pump owners who want clean visibility into
                            every litre and every rupee – across fuel, cash and staff –
                            without depending on spreadsheets or blind trust.
                        </p>
                        <div className="flex flex-wrap items-center gap-3">
                            <Button asChild size="lg">
                                <Link href="/login">Login to VAMI</Link>
                            </Button>
                            <Button asChild variant="outline" size="lg">
                                <Link href="#features">Explore features</Link>
                            </Button>
                            <Button
                                asChild
                                variant="ghost"
                                size="lg"
                                className="text-xs md:text-sm"
                            >
                                <Link href="mailto:support@vami.app">
                                    Contact us for a walkthrough
                                </Link>
                            </Button>
                        </div>
                    </div>

                    <motion.div
                        id="features"
                        className="space-y-4"
                        variants={fadeIn}
                        transition={{ duration: 0.7, delay: 0.15 }}
                    >
                        <Card className="bg-card/80 backdrop-blur border-primary/20 shadow-[0_0_40px_rgba(37,99,235,0.25)]">
                            <CardContent className="pt-6 space-y-4">
                                <div className="flex items-center justify-between">
                                    <p className="text-sm font-medium text-muted-foreground">
                                        Today&apos;s overview
                                    </p>
                                    <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-medium text-primary">
                                        Live preview
                                    </span>
                                </div>
                                <div className="grid grid-cols-2 gap-3 text-xs">
                                    <div className="rounded-lg bg-background/60 p-3 border border-border/60">
                                        <p className="text-muted-foreground">Network revenue</p>
                                        <p className="mt-1 text-lg font-semibold text-primary">
                                            ₹12.4L
                                        </p>
                                        <p className="mt-0.5 text-[10px] text-emerald-400">
                                            +8.2% vs yesterday
                                        </p>
                                    </div>
                                    <div className="rounded-lg bg-background/60 p-3 border border-border/60">
                                        <p className="text-muted-foreground">Shrinkage</p>
                                        <p className="mt-1 text-lg font-semibold">
                                            0.42%
                                        </p>
                                        <p className="mt-0.5 text-[10px] text-amber-400">
                                            Within threshold
                                        </p>
                                    </div>
                                    <div className="rounded-lg bg-background/60 p-3 border border-border/60">
                                        <p className="text-muted-foreground">
                                            Pending cash shifts
                                        </p>
                                        <p className="mt-1 text-lg font-semibold">
                                            3
                                        </p>
                                        <p className="mt-0.5 text-[10px] text-amber-400">
                                            Close before 20:30
                                        </p>
                                    </div>
                                    <div className="rounded-lg bg-background/60 p-3 border border-border/60">
                                        <p className="text-muted-foreground">
                                            Open edit requests
                                        </p>
                                        <p className="mt-1 text-lg font-semibold">
                                            2
                                        </p>
                                        <p className="mt-0.5 text-[10px] text-sky-400">
                                            Awaiting owner approval
                                        </p>
                                    </div>
                                </div>
                                <p className="pt-2 text-[11px] text-muted-foreground">
                                    Login to see your own live data, locations and staff in a
                                    single dashboard.
                                </p>
                            </CardContent>
                        </Card>
                    </motion.div>
                </motion.section>

                <motion.section
                    id="highlights"
                    className="pt-4 md:pt-8 space-y-8 md:space-y-10"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                    variants={fadeInUp}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                >
                    <div className="space-y-2">
                        <p className="text-xs font-semibold tracking-wide text-primary uppercase">
                            Designed for pump owners
                        </p>
                        <h2 className="text-xl md:text-2xl font-semibold tracking-tight">
                            Grow faster with clean numbers and no staff drama.
                        </h2>
                    </div>
                    <div className="grid gap-4 md:grid-cols-3">
                        <div className="rounded-xl border border-border/60 bg-card/40 p-4 space-y-3">
                            <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                                <ShieldCheck className="h-6 w-6" />
                            </div>
                            <p className="text-sm font-semibold">100% data isolation</p>
                            <p className="text-xs text-muted-foreground">
                                Your network lives in its own secure space.
                            </p>
                        </div>
                        <div className="rounded-xl border border-border/60 bg-card/40 p-4 space-y-3">
                            <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                                <Droplets className="h-6 w-6" />
                            </div>
                            <p className="text-sm font-semibold">Evaporation under control</p>
                            <p className="text-xs text-muted-foreground">
                                Shrinkage is tracked automatically with clear alerts.
                            </p>
                        </div>
                        <div className="rounded-xl border border-border/60 bg-card/40 p-4 space-y-3">
                            <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                                <WalletCards className="h-6 w-6" />
                            </div>
                            <p className="text-sm font-semibold">Cash clarity, every shift</p>
                            <p className="text-xs text-muted-foreground">
                                Cash, UPI and card gaps are visible in one view.
                            </p>
                        </div>
                    </div>
                </motion.section>

                <motion.section
                    className="md:pt-2"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={fadeIn}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                >
                    <Card className="bg-card/60 border-border/70">
                        <CardContent className="p-6 md:p-8 grid gap-6 md:grid-cols-2 md:items-start">
                            <div className="space-y-2">
                                <p className="text-xs font-semibold tracking-wide text-destructive uppercase">
                                    Without VAMI today
                                </p>
                                <h3 className="text-lg md:text-xl font-semibold tracking-tight">
                                    Spreadsheets, stories and missing rupees.
                                </h3>
                                <ul className="mt-2 space-y-1 text-xs md:text-sm text-muted-foreground">
                                    <li>No single source of truth across pumps and shifts.</li>
                                    <li>Shrinkage and cash leaks are noticed weeks later.</li>
                                    <li>Disputes with staff take time and energy.</li>
                                </ul>
                            </div>
                            <div className="space-y-2">
                                <p className="text-xs font-semibold tracking-wide text-primary uppercase">
                                    Other software in the market
                                </p>
                                <h3 className="text-lg md:text-xl font-semibold tracking-tight">
                                    Heavy, expensive and not built for you.
                                </h3>
                                <ul className="mt-2 space-y-1 text-xs md:text-sm text-muted-foreground">
                                    <li>High upfront license fees and long lock‑ins.</li>
                                    <li>Complex ERP-style screens your staff won&apos;t use.</li>
                                    <li>Customisation and support add hidden recurring costs.</li>
                                </ul>
                            </div>
                        </CardContent>
                    </Card>
                </motion.section>

                <motion.section
                    id="roles"
                    className="grid gap-8 md:grid-cols-2 text-xs md:text-sm md:pt-4"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={fadeInUp}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                >
                    <div className="rounded-xl border border-border/60 bg-card/40 p-5 space-y-3">
                        <div className="flex items-center gap-2">
                            <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                                <Users className="h-6 w-6" />
                            </div>
                            <p className="text-xs font-semibold text-sky-400 uppercase tracking-wide">
                                You – the pump owner
                            </p>
                        </div>
                        <p className="text-sm font-semibold">
                            One dashboard for every station and shift.
                        </p>
                        <ul className="mt-2 space-y-1 text-muted-foreground">
                            <li>See revenue, shrinkage and cash position for each location.</li>
                            <li>Know exactly which manager closed which shift and when.</li>
                            <li>Lock important numbers with an approval workflow.</li>
                        </ul>
                    </div>
                    <div className="rounded-xl border border-border/60 bg-card/40 p-5 space-y-3">
                        <div className="flex items-center gap-2">
                            <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                                <Clock3 className="h-6 w-6" />
                            </div>
                            <p className="text-xs font-semibold text-amber-400 uppercase tracking-wide">
                                Your branch managers
                            </p>
                        </div>
                        <p className="text-sm font-semibold">
                            Restricted, accountable data entry.
                        </p>
                        <ul className="mt-2 space-y-1 text-muted-foreground">
                            <li>Only fill daily fuel and cash numbers for their own pump.</li>
                            <li>No editing history – they must request changes with reason.</li>
                            <li>No access to other locations or money movement settings.</li>
                        </ul>
                    </div>
                </motion.section>

                <motion.section
                    id="contact"
                    className="border-t border-border/60 pt-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-sm"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={fadeIn}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                >
                    <div>
                        <p className="text-base font-semibold">
                            Custom pricing for your network
                        </p>
                        <p className="text-xs text-muted-foreground mt-1 max-w-md">
                            Pricing is tailored to your pumps and locations – share a few details
                            and we&apos;ll suggest the most efficient rollout plan.
                        </p>
                        <p className="mt-2 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-[11px] font-medium text-primary">
                            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                            Custom pricing · Talk to us to get a quote
                        </p>
                    </div>
                    <div className="flex flex-wrap gap-3 items-center">
                        <Button asChild size="sm">
                            <Link href="mailto:support@vami.app">
                                Email us at support@vami.app
                            </Link>
                        </Button>
                        <Button
                            asChild
                            variant="outline"
                            size="sm"
                            className="text-xs"
                        >
                            <Link href="#features">See what VAMI tracks</Link>
                        </Button>
                    </div>
                </motion.section>
            </div>
        </main>
    );
}