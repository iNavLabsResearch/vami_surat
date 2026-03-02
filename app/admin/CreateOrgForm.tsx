"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface Org {
    id: string;
    name: string;
    email?: string;
    city?: string;
    state?: string;
    isActive: boolean;
    createdAt: string;
}

interface CreateOrgFormProps {
    initialOrgs: Org[];
}

export function CreateOrgSection({ initialOrgs }: CreateOrgFormProps) {
    // Hide the internal software-owner organisation (VAMI's own org)
    const SOFTWARE_OWNER_EMAIL = "admin@vamisurat.com";
    const [orgs, setOrgs] = useState<Org[]>(
        initialOrgs.filter((org) => org.email !== SOFTWARE_OWNER_EMAIL)
    );
    const [showForm, setShowForm] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState(false);

    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        city: "",
        state: "",
        address: "",
        gstNumber: "",
    });

    function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setError(null);
        setLoading(true);
        try {
            // Strip empty strings so optional fields pass Zod validation
            const payload = Object.fromEntries(
                Object.entries(form).filter(([, v]) => v !== "")
            );
            const res = await fetch("/api/admin/organizations", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });
            const data = await res.json();
            if (!res.ok) {
                setError(
                    typeof data.error === "string"
                        ? data.error
                        : "Failed to create organisation."
                );
                return;
            }
            setOrgs((prev) => [data.data, ...prev]);
            setSuccess(true);
            setShowForm(false);
            setForm({ name: "", email: "", phone: "", city: "", state: "", address: "", gstNumber: "" });
            setTimeout(() => setSuccess(false), 4000);
        } catch {
            setError("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <section className="space-y-4">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                        Organisations
                    </h2>
                    <p className="text-[11px] text-muted-foreground mt-0.5">
                        {orgs.length} organisation{orgs.length !== 1 ? "s" : ""} on the platform
                    </p>
                </div>
                <Button
                    size="sm"
                    className="h-8 text-xs"
                    onClick={() => { setShowForm((v) => !v); setError(null); }}
                >
                    {showForm ? "Cancel" : "+ New organisation"}
                </Button>
            </div>

            {success && (
                <div className="rounded-lg border border-green-500/30 bg-green-500/10 px-4 py-2.5 text-xs text-green-400">
                    Organisation created successfully.
                </div>
            )}

            {showForm && (
                <form
                    onSubmit={handleSubmit}
                    className="rounded-xl border border-primary/30 bg-card/80 p-5 space-y-4"
                >
                    <p className="text-sm font-medium">New organisation</p>
                    <div className="grid gap-3 sm:grid-cols-2">
                        <div className="space-y-1.5">
                            <Label htmlFor="name" className="text-xs">Organisation name *</Label>
                            <Input
                                id="name"
                                name="name"
                                value={form.name}
                                onChange={handleChange}
                                placeholder="e.g. Shah Petrolium Pvt Ltd"
                                required
                                className="h-8 text-sm"
                            />
                        </div>
                        <div className="space-y-1.5">
                            <Label htmlFor="email" className="text-xs">Owner email</Label>
                            <Input
                                id="email"
                                name="email"
                                type="email"
                                value={form.email}
                                onChange={handleChange}
                                placeholder="owner@company.com"
                                className="h-8 text-sm"
                            />
                        </div>
                        <div className="space-y-1.5">
                            <Label htmlFor="phone" className="text-xs">Phone</Label>
                            <Input
                                id="phone"
                                name="phone"
                                value={form.phone}
                                onChange={handleChange}
                                placeholder="+91 98765 43210"
                                className="h-8 text-sm"
                            />
                        </div>
                        <div className="space-y-1.5">
                            <Label htmlFor="city" className="text-xs">City</Label>
                            <Input
                                id="city"
                                name="city"
                                value={form.city}
                                onChange={handleChange}
                                placeholder="Surat"
                                className="h-8 text-sm"
                            />
                        </div>
                        <div className="space-y-1.5">
                            <Label htmlFor="state" className="text-xs">State</Label>
                            <Input
                                id="state"
                                name="state"
                                value={form.state}
                                onChange={handleChange}
                                placeholder="Gujarat"
                                className="h-8 text-sm"
                            />
                        </div>
                        <div className="space-y-1.5">
                            <Label htmlFor="gstNumber" className="text-xs">GST number</Label>
                            <Input
                                id="gstNumber"
                                name="gstNumber"
                                value={form.gstNumber}
                                onChange={handleChange}
                                placeholder="24XXXXX1234X1Z5"
                                className="h-8 text-sm"
                            />
                        </div>
                        <div className="space-y-1.5 sm:col-span-2">
                            <Label htmlFor="address" className="text-xs">Address</Label>
                            <Input
                                id="address"
                                name="address"
                                value={form.address}
                                onChange={handleChange}
                                placeholder="Street, locality…"
                                className="h-8 text-sm"
                            />
                        </div>
                    </div>
                    {error && (
                        <p className="text-xs text-destructive">{error}</p>
                    )}
                    <div className="flex gap-2">
                        <Button type="submit" size="sm" className="h-8" disabled={loading}>
                            {loading ? "Creating…" : "Create organisation"}
                        </Button>
                        <Button
                            type="button"
                            size="sm"
                            variant="ghost"
                            className="h-8"
                            onClick={() => setShowForm(false)}
                        >
                            Cancel
                        </Button>
                    </div>
                </form>
            )}

            {/* Org list */}
            {orgs.length === 0 ? (
                <div className="rounded-xl border border-border/60 bg-card/60 p-6 text-center space-y-2">
                    <p className="text-sm font-medium">No organisations yet</p>
                    <p className="text-xs text-muted-foreground">
                        Create the first organisation to onboard your pilot customer.
                    </p>
                </div>
            ) : (
                <div className="rounded-xl border border-border/60 bg-card/60 overflow-hidden">
                    <div className="grid grid-cols-[1fr_auto_auto_auto] gap-0 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground px-4 py-2.5 border-b border-border/40">
                        <span>Organisation</span>
                        <span className="hidden sm:block w-28 text-right">City</span>
                        <span className="w-20 text-right">Status</span>
                        <span className="w-20 text-right">Created</span>
                    </div>
                    <div className="divide-y divide-border/30">
                        {orgs.map((org) => (
                            <div
                                key={org.id}
                                className="grid grid-cols-[1fr_auto_auto_auto] gap-0 items-center px-4 py-3"
                            >
                                <div className="min-w-0">
                                    <p className="text-sm font-medium truncate">{org.name}</p>
                                    {org.email && (
                                        <p className="text-[11px] text-muted-foreground truncate">{org.email}</p>
                                    )}
                                </div>
                                <span className="hidden sm:block w-28 text-right text-xs text-muted-foreground">
                                    {org.city ?? "—"}
                                </span>
                                <span className="w-20 text-right">
                                    <span className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-medium ${
                                        org.isActive
                                            ? "bg-green-500/10 text-green-400"
                                            : "bg-red-500/10 text-red-400"
                                    }`}>
                                        {org.isActive ? "Active" : "Inactive"}
                                    </span>
                                </span>
                                <span className="w-20 text-right text-[11px] text-muted-foreground">
                                    {new Date(org.createdAt).toLocaleDateString("en-IN", {
                                        day: "numeric",
                                        month: "short",
                                    })}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </section>
    );
}
