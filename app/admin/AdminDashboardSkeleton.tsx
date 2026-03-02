"use client";

import { Tabs, TabsContent, TabsList } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export function AdminDashboardSkeleton() {
    return (
        <div className="p-6 md:p-8">
            <div className="mb-6">
                <Skeleton className="h-3 w-24" />
                <Skeleton className="mt-2 h-8 w-64" />
                <Skeleton className="mt-2 h-4 w-96 max-w-full" />
            </div>

            <Tabs value="overview" className="space-y-6">
                <TabsList className="inline-flex h-11 rounded-lg bg-muted/60 p-1">
                    <Skeleton className="h-9 w-24 rounded-md" />
                    <Skeleton className="ml-1 h-9 w-28 rounded-md" />
                    <Skeleton className="ml-1 h-9 w-28 rounded-md" />
                    <Skeleton className="ml-1 h-9 w-20 rounded-md" />
                </TabsList>

                <TabsContent value="overview" className="mt-0 space-y-6">
                    <section>
                        <Skeleton className="mb-3 h-3 w-32" />
                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                            {[1, 2, 3, 4].map((i) => (
                                <Card
                                    key={i}
                                    className="rounded-xl border-border/60"
                                >
                                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                        <Skeleton className="h-3 w-20" />
                                        <Skeleton className="h-8 w-8 rounded-lg" />
                                    </CardHeader>
                                    <CardContent>
                                        <Skeleton className="mb-2 h-8 w-16" />
                                        <Skeleton className="h-3 w-24" />
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </section>
                </TabsContent>
            </Tabs>
        </div>
    );
}
