// Central TypeScript types for VAMI

export type UserRole =
    | "software_owner"
    | "pump_owner"
    | "branch_manager"
    | "admin";

export interface Organization {
    id: string;
    name: string;
    email?: string;
    phone?: string;
    address?: string;
    city?: string;
    state?: string;
    gstNumber?: string;
    createdAt: string;
    updatedAt: string;
    isActive: boolean;
}

export interface User {
    id: string;
    authUserId?: string;
    orgId: string;
    email: string;
    role: UserRole;
    fullName?: string;
    phone?: string;
    lastLogin?: string;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
}

export interface PumpLocation {
    id: string;
    orgId: string;
    name: string;
    code?: string;
    address?: string;
    city?: string;
    state?: string;
    latitude?: number;
    longitude?: number;
    createdAt: string;
    updatedAt: string;
    isActive: boolean;
}

export interface BranchManager {
    id: string;
    orgId: string;
    userId: string;
    pumpId: string;
    shift: string;
    prNumber?: string;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
    user?: User;
    pump?: PumpLocation;
}

export interface FuelInventory {
    id: string;
    orgId: string;
    pumpId: string;
    managerId: string;
    recordDate: string;
    openingStock: number;
    stockReceived: number;
    stockSold: number;
    closingStock: number;
    expectedClosing?: number;
    shrinkageLitres?: number;
    shrinkagePercentage?: number;
    evaporationRate?: number;
    status: string;
    submittedAt?: string;
    submittedBy?: string;
    approvedAt?: string;
    approvedBy?: string;
    version: number;
    notes?: string;
    createdAt: string;
    updatedAt: string;
    pump?: PumpLocation;
    manager?: BranchManager;
}

export interface CashRecord {
    id: string;
    orgId: string;
    pumpId: string;
    managerId: string;
    shiftDate: string;
    shiftStartTime?: string;
    shiftEndTime?: string;
    cardSales: number;
    upiSales: number;
    cashSales: number;
    totalSales: number;
    openingCash?: number;
    cashReceived?: number;
    expectedClosing?: number;
    actualClosing?: number;
    cashDifference?: number;
    status: string;
    submittedAt?: string;
    submittedBy?: string;
    bankDepositedAt?: string;
    bankDepositedBy?: string;
    bankReferenceNo?: string;
    version: number;
    notes?: string;
    createdAt: string;
    updatedAt: string;
    pump?: PumpLocation;
    manager?: BranchManager;
}

export interface EditRequest {
    id: string;
    orgId: string;
    recordType: string;
    recordId: string;
    requestedBy: string;
    requestedAt: string;
    reason?: string;
    oldValues: Record<string, unknown>;
    newValues: Record<string, unknown>;
    status: string;
    reviewedBy?: string;
    reviewedAt?: string;
    reviewComments?: string;
    createdAt: string;
    updatedAt: string;
    requester?: User;
    reviewer?: User;
}

export interface Notification {
    id: string;
    orgId: string;
    userId: string;
    type: string;
    title?: string;
    message?: string;
    data?: Record<string, unknown>;
    isRead: boolean;
    emailSent: boolean;
    sentAt: string;
    emailSentAt?: string;
    createdAt: string;
}

export interface AuditLog {
    id: string;
    orgId: string;
    userId?: string;
    action: string;
    entityType?: string;
    entityId?: string;
    oldValues?: Record<string, unknown>;
    newValues?: Record<string, unknown>;
    ipAddress?: string;
    userAgent?: string;
    createdAt: string;
    user?: User;
}

// Dashboard metrics
export interface DashboardMetrics {
    totalSalesToday: number;
    totalSalesMonth: number;
    pendingSubmissions: number;
    activeAlerts: number;
    activeLocations: number;
    totalManagers: number;
    shrinkageAlerts: number;
    pendingEditRequests: number;
}

// Pagination
export interface PaginatedResponse<T> {
    data: T[];
    total: number;
    page: number;
    perPage: number;
    hasMore: boolean;
}

// API Response
export interface ApiResponse<T = unknown> {
    success: boolean;
    data?: T;
    error?: string;
    message?: string;
}
