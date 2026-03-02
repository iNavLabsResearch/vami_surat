import { z } from "zod";

export const loginSchema = z.object({
    email: z.string().email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters"),
});

export const registerSchema = z.object({
    orgName: z.string().min(2, "Organization name must be at least 2 characters"),
    fullName: z.string().min(2, "Full name must be at least 2 characters"),
    email: z.string().email("Invalid email address"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    phone: z.string().optional(),
});

export const fuelInventorySchema = z.object({
    pumpId: z.string().uuid("Invalid pump ID"),
    recordDate: z.string().min(1, "Date is required"),
    openingStock: z.coerce.number().min(0, "Opening stock must be positive"),
    stockReceived: z.coerce.number().min(0, "Stock received must be positive"),
    stockSold: z.coerce.number().min(0, "Stock sold must be positive"),
    closingStock: z.coerce.number().min(0, "Closing stock must be positive"),
    notes: z.string().optional(),
});

export const cashRecordSchema = z.object({
    pumpId: z.string().uuid("Invalid pump ID"),
    shiftDate: z.string().min(1, "Shift date is required"),
    shiftStartTime: z.string().min(1, "Shift start time is required"),
    shiftEndTime: z.string().min(1, "Shift end time is required"),
    cardSales: z.coerce.number().min(0, "Card sales must be positive"),
    upiSales: z.coerce.number().min(0, "UPI sales must be positive"),
    cashSales: z.coerce.number().min(0, "Cash sales must be positive"),
    openingCash: z.coerce.number().min(0, "Opening cash must be positive"),
    cashReceived: z.coerce.number().min(0, "Cash received must be positive"),
    actualClosing: z.coerce.number().min(0, "Actual closing must be positive"),
    notes: z.string().optional(),
});

export const editRequestSchema = z.object({
    recordType: z.enum(["fuel_inventory", "cash_records"]),
    recordId: z.string().uuid("Invalid record ID"),
    reason: z.string().min(10, "Reason must be at least 10 characters"),
    newValues: z.record(z.string(), z.unknown()),
});

export const locationSchema = z.object({
    name: z.string().min(2, "Location name must be at least 2 characters"),
    code: z.string().optional(),
    address: z.string().optional(),
    city: z.string().optional(),
    state: z.string().optional(),
});

export const organizationSchema = z.object({
    name: z.string().min(2, "Organization name must be at least 2 characters"),
    email: z.string().email().optional(),
    phone: z.string().optional(),
    address: z.string().optional(),
    city: z.string().optional(),
    state: z.string().optional(),
    gstNumber: z.string().optional(),
});

export const managerSchema = z.object({
    userId: z.string().uuid("Invalid user ID"),
    pumpId: z.string().uuid("Invalid pump ID"),
    shift: z.enum(["morning", "afternoon", "night", "full_day"]),
    prNumber: z.string().optional(),
});

export const bankDepositSchema = z.object({
    bankReferenceNo: z.string().min(1, "Bank reference number is required"),
    notes: z.string().optional(),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type FuelInventoryInput = z.infer<typeof fuelInventorySchema>;
export type CashRecordInput = z.infer<typeof cashRecordSchema>;
export type EditRequestInput = z.infer<typeof editRequestSchema>;
export type LocationInput = z.infer<typeof locationSchema>;
export type OrganizationInput = z.infer<typeof organizationSchema>;
export type ManagerInput = z.infer<typeof managerSchema>;
export type BankDepositInput = z.infer<typeof bankDepositSchema>;
