"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/card";
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetDescription,
} from "@/components/ui/sheet";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MoreHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";

export interface OrgRow {
    id: string;
    name: string;
    email?: string;
    city?: string;
    state?: string;
    isActive: boolean;
    createdAt: string;
}

interface OrganisationsTabProps {
    initialOrgs: OrgRow[];
}

const formDefaults = {
    name: "",
    email: "",
    phone: "",
    city: "",
    state: "",
    address: "",
    gstNumber: "",
};

export function OrganisationsTab({ initialOrgs }: OrganisationsTabProps) {
    const router = useRouter();
    const [orgs, setOrgs] = useState<OrgRow[]>(initialOrgs);
    const [sheetOpen, setSheetOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState(false);
    const [form, setForm] = useState(formDefaults);

    function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setError(null);
        setLoading(true);
        try {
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
            setSheetOpen(false);
            setForm(formDefaults);
            setTimeout(() => setSuccess(false), 4000);
            router.refresh();
        } catch {
            setError("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-sm font-semibold tracking-tight">
                        Organisations
                    </h2>
                    <p className="text-xs text-muted-foreground mt-0.5">
                        {orgs.length} organisation{orgs.length !== 1 ? "s" : ""}{" "}
                        on the platform (excluding your own)
                    </p>
                </div>
                <Button
                    size="sm"
                    onClick={() => {
                        setSheetOpen(true);
                        setError(null);
                    }}
                >
                    + New organisation
                </Button>
            </div>

            {success && (
                <div className="rounded-lg border border-green-500/30 bg-green-500/10 px-4 py-2.5 text-xs text-green-400">
                    Organisation created successfully.
                </div>
            )}

            <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
                <SheetContent side="right" className="w-full sm:max-w-md">
                    <SheetHeader>
                        <SheetTitle>New organisation</SheetTitle>
                        <SheetDescription>
                            Add a pilot customer organisation. Your own org is
                            not listed here.
                        </SheetDescription>
                    </SheetHeader>
                    <form
                        onSubmit={handleSubmit}
                        className="mt-6 space-y-4"
                    >
                        <div className="space-y-2">
                            <Label htmlFor="name">Organisation name *</Label>
                            <Input
                                id="name"
                                name="name"
                                value={form.name}
                                onChange={handleChange}
                                placeholder="e.g. Shah Petrolium Pvt Ltd"
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="email">Owner email</Label>
                            <Input
                                id="email"
                                name="email"
                                type="email"
                                value={form.email}
                                onChange={handleChange}
                                placeholder="owner@company.com"
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="phone">Phone</Label>
                                <Input
                                    id="phone"
                                    name="phone"
                                    value={form.phone}
                                    onChange={handleChange}
                                    placeholder="+91 98765 43210"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="city">City</Label>
                                <Input
                                    id="city"
                                    name="city"
                                    value={form.city}
                                    onChange={handleChange}
                                    placeholder="Surat"
                                />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="state">State</Label>
                            <Input
                                id="state"
                                name="state"
                                value={form.state}
                                onChange={handleChange}
                                placeholder="Gujarat"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="address">Address</Label>
                            <Input
                                id="address"
                                name="address"
                                value={form.address}
                                onChange={handleChange}
                                placeholder="Street, locality…"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="gstNumber">GST number</Label>
                            <Input
                                id="gstNumber"
                                name="gstNumber"
                                value={form.gstNumber}
                                onChange={handleChange}
                                placeholder="24XXXXX1234X1Z5"
                            />
                        </div>
                        {error && (
                            <p className="text-xs text-destructive">{error}</p>
                        )}
                        <div className="flex gap-2 pt-2">
                            <Button type="submit" disabled={loading}>
                                {loading ? "Creating…" : "Create organisation"}
                            </Button>
                            <Button
                                type="button"
                                variant="ghost"
                                onClick={() => setSheetOpen(false)}
                            >
                                Cancel
                            </Button>
                        </div>
                    </form>
                </SheetContent>
            </Sheet>

            <Card className="overflow-hidden rounded-xl">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="border-b border-border/40 bg-muted/30">
                                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                                    Organisation
                                </th>
                                <th className="hidden px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground sm:table-cell">
                                    City
                                </th>
                                <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                                    Status
                                </th>
                                <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                                    Created
                                </th>
                                <th className="w-12 px-2 py-3" />
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border/30">
                            {orgs.map((org) => (
                                <tr
                                    key={org.id}
                                    className="transition-colors hover:bg-muted/20"
                                >
                                    <td className="px-4 py-3">
                                        <p className="font-medium">{org.name}</p>
                                        {org.email && (
                                            <p className="text-xs text-muted-foreground truncate max-w-[200px]">
                                                {org.email}
                                            </p>
                                        )}
                                    </td>
                                    <td className="hidden px-4 py-3 text-muted-foreground sm:table-cell">
                                        {org.city ?? "—"}
                                    </td>
                                    <td className="px-4 py-3 text-right">
                                        <Badge
                                            variant={
                                                org.isActive
                                                    ? "default"
                                                    : "secondary"
                                            }
                                            className={cn(
                                                org.isActive
                                                    ? "bg-green-500/15 text-green-600 dark:text-green-400 border-green-500/30"
                                                    : "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/30"
                                            )}
                                        >
                                            {org.isActive ? "Active" : "Inactive"}
                                        </Badge>
                                    </td>
                                    <td className="px-4 py-3 text-right text-muted-foreground">
                                        {new Date(
                                            org.createdAt
                                        ).toLocaleDateString("en-IN", {
                                            day: "numeric",
                                            month: "short",
                                        })}
                                    </td>
                                    <td className="px-2 py-3">
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    className="h-8 w-8"
                                                >
                                                    <MoreHorizontal className="h-4 w-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuItem disabled>
                                                    View details
                                                </DropdownMenuItem>
                                                <DropdownMenuItem disabled>
                                                    Edit
                                                </DropdownMenuItem>
                                                <DropdownMenuItem disabled className="text-destructive">
                                                    Deactivate
                                                </DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {orgs.length === 0 && (
                    <div className="py-12 text-center">
                        <p className="text-sm font-medium text-muted-foreground">
                            No customer organisations yet
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                            Create the first organisation to onboard a pilot
                            customer.
                        </p>
                        <Button
                            className="mt-4"
                            onClick={() => setSheetOpen(true)}
                        >
                            + New organisation
                        </Button>
                    </div>
                )}
            </Card>
        </div>
    );
}
