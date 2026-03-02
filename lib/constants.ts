export const ROLES = {
    SOFTWARE_OWNER: "software_owner",
    PUMP_OWNER: "pump_owner",
    BRANCH_MANAGER: "branch_manager",
    ADMIN: "admin",
} as const;

export type UserRole = (typeof ROLES)[keyof typeof ROLES];

export const FUEL_STATUS = {
    DRAFT: "draft",
    SUBMITTED: "submitted",
    APPROVED: "approved",
    REJECTED: "rejected",
} as const;

export const CASH_STATUS = {
    PENDING_SUBMISSION: "pending_submission",
    SUBMITTED_TO_BANK: "submitted_to_bank",
    BANK_CONFIRMED: "bank_confirmed",
} as const;

export const EDIT_REQUEST_STATUS = {
    PENDING: "pending",
    APPROVED: "approved",
    REJECTED: "rejected",
} as const;

export const SHIFTS = [
    { value: "morning", label: "Morning (6 AM - 2 PM)" },
    { value: "afternoon", label: "Afternoon (2 PM - 10 PM)" },
    { value: "night", label: "Night (10 PM - 6 AM)" },
    { value: "full_day", label: "Full Day (24 hours)" },
] as const;

export const RECORD_TYPES = {
    FUEL: "fuel_inventory",
    CASH: "cash_records",
} as const;

export const NOTIFICATION_TYPES = {
    EVAPORATION_ALERT: "evaporation_alert",
    LATE_SUBMISSION: "late_submission",
    EDIT_REQUEST: "edit_request",
    EDIT_APPROVED: "edit_approved",
    EDIT_REJECTED: "edit_rejected",
    BANK_DEPOSIT: "bank_deposit",
    DAILY_DIGEST: "daily_digest",
} as const;

export const SHRINKAGE_THRESHOLD = 0.5; // 0.5%
export const SHRINKAGE_WARNING = 0.3; // 0.3%
export const LATE_SUBMISSION_HOUR = 20; // 8 PM
export const LATE_SUBMISSION_MINUTE = 30; // 20:30

export const ITEMS_PER_PAGE = 20;
