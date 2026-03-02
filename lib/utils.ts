import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number, currency = "INR"): string {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency,
        minimumFractionDigits: 2,
    }).format(amount);
}

export function formatDate(date: string | Date): string {
    return new Intl.DateTimeFormat("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    }).format(new Date(date));
}

export function formatDateTime(date: string | Date): string {
    return new Intl.DateTimeFormat("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    }).format(new Date(date));
}

export function calcShrinkage(
    openingStock: number,
    stockReceived: number,
    stockSold: number,
    closingStock: number
): {
    shrinkageLitres: number;
    shrinkagePercentage: number;
    evaporationRate: number;
} {
    const shrinkageLitres = openingStock + stockReceived - stockSold - closingStock;
    const totalInput = openingStock + stockReceived;
    const shrinkagePercentage = totalInput > 0 ? (shrinkageLitres / totalInput) * 100 : 0;
    const evaporationRate = shrinkagePercentage - 0.5;

    return {
        shrinkageLitres: parseFloat(shrinkageLitres.toFixed(2)),
        shrinkagePercentage: parseFloat(shrinkagePercentage.toFixed(3)),
        evaporationRate: parseFloat(evaporationRate.toFixed(3)),
    };
}

export function calcCashDifference(
    openingCash: number,
    cardSales: number,
    upiSales: number,
    cashSales: number,
    actualClosing: number
): {
    expectedClosing: number;
    cashDifference: number;
    isBalanced: boolean;
} {
    const expectedClosing = openingCash + cashSales; // Only cash sales add to physical cash
    const cashDifference = actualClosing - expectedClosing;
    const isBalanced = Math.abs(cashDifference) < 0.01;

    return {
        expectedClosing: parseFloat(expectedClosing.toFixed(2)),
        cashDifference: parseFloat(cashDifference.toFixed(2)),
        isBalanced,
    };
}

export function getStatusColor(status: string): string {
    const statusColors: Record<string, string> = {
        draft: "text-muted-foreground",
        submitted: "text-chart-2",
        approved: "text-chart-2",
        rejected: "text-destructive",
        pending: "text-chart-3",
        pending_submission: "text-chart-3",
        submitted_to_bank: "text-chart-1",
        bank_confirmed: "text-chart-2",
        active: "text-chart-2",
        inactive: "text-muted-foreground",
    };
    return statusColors[status] || "text-foreground";
}

export function getStatusBadgeVariant(status: string): "default" | "secondary" | "destructive" | "outline" {
    const variants: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
        approved: "default",
        bank_confirmed: "default",
        submitted: "secondary",
        submitted_to_bank: "secondary",
        draft: "outline",
        pending: "outline",
        pending_submission: "outline",
        rejected: "destructive",
        inactive: "destructive",
    };
    return variants[status] || "outline";
}

export function truncate(str: string, length: number): string {
    if (str.length <= length) return str;
    return str.slice(0, length) + "...";
}
