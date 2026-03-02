"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

interface StatCardProps {
    label: string;
    value: string | number;
    sub: string;
    icon: React.ReactNode;
    valueClassName?: string;
    isLoading?: boolean;
}

export function StatCard({
    label,
    value,
    sub,
    icon,
    valueClassName,
    isLoading,
}: StatCardProps) {
    return (
        <Card className="rounded-xl border-border/60 shadow-sm transition-shadow hover:shadow-md">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    {label}
                </p>
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted/60">
                    {icon}
                </div>
            </CardHeader>
            <CardContent>
                {isLoading ? (
                    <Skeleton className="mb-1 h-8 w-16" />
                ) : (
                    <p
                        className={cn(
                            "text-2xl font-semibold tabular-nums",
                            valueClassName
                        )}
                    >
                        {value}
                    </p>
                )}
                <p className="text-xs text-muted-foreground">{sub}</p>
            </CardContent>
        </Card>
    );
}
