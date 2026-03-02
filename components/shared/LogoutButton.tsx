"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

interface LogoutButtonProps {
    variant?: "default" | "ghost" | "outline";
    className?: string;
}

export function LogoutButton({ variant = "ghost", className }: LogoutButtonProps) {
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    async function handleLogout() {
        setLoading(true);
        try {
            await fetch("/api/auth/logout", { method: "POST" });
        } finally {
            router.replace("/login");
        }
    }

    return (
        <Button
            variant={variant}
            className={className}
            onClick={handleLogout}
            disabled={loading}
            size="sm"
        >
            {loading ? "Signing out…" : "Sign out"}
        </Button>
    );
}
