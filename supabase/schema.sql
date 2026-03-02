-- VAMI Supabase Schema
-- Run this in your Supabase SQL editor (project connected to vami-surat.jiobase.com)

-- ============================================
-- EXTENSIONS
-- ============================================
create extension if not exists "pgcrypto";

-- ============================================
-- ORGANIZATIONS (Multi-tenancy Foundation)
-- ============================================
create table if not exists organizations (
  id uuid primary key default gen_random_uuid(),
  name varchar(255) not null,
  email varchar(255) unique,
  phone varchar(20),
  address text,
  city varchar(100),
  state varchar(100),
  gst_number varchar(50),
  created_at timestamp default now(),
  updated_at timestamp default now(),
  is_active boolean default true
);

-- ============================================
-- USERS (Pump Owners, Branch Managers, Admins)
-- ============================================
create table if not exists users (
  id uuid primary key default gen_random_uuid(),
  -- Supabase auth user id (auth.users.id)
  auth_user_id uuid unique not null,
  org_id uuid not null references organizations(id) on delete cascade,
  role varchar(50) not null,
  full_name varchar(255),
  phone varchar(20),
  last_login timestamp,
  is_active boolean default true,
  created_at timestamp default now(),
  updated_at timestamp default now()
);

create index if not exists idx_users_org_id on users(org_id);

-- ============================================
-- PUMP LOCATIONS (Gas Stations)
-- ============================================
create table if not exists pump_locations (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references organizations(id) on delete cascade,
  name varchar(255) not null,
  code varchar(50) unique,
  address text,
  city varchar(100),
  state varchar(100),
  latitude decimal(10, 8),
  longitude decimal(11, 8),
  created_at timestamp default now(),
  updated_at timestamp default now(),
  is_active boolean default true
);

create index if not exists idx_locations_org_id on pump_locations(org_id);

-- ============================================
-- BRANCH MANAGERS (Staff - Linked to Users)
-- ============================================
create table if not exists branch_managers (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references organizations(id) on delete cascade,
  user_id uuid not null unique references users(id) on delete cascade,
  pump_id uuid not null references pump_locations(id) on delete cascade,
  shift varchar(50) not null,
  pr_number varchar(50) unique,
  is_active boolean default true,
  created_at timestamp default now(),
  updated_at timestamp default now()
);

create index if not exists idx_managers_org_pump on branch_managers(org_id, pump_id);

-- ============================================
-- FUEL INVENTORY (Daily Records with Shrinkage)
-- ============================================
create table if not exists fuel_inventory (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references organizations(id) on delete cascade,
  pump_id uuid not null references pump_locations(id),
  manager_id uuid not null references branch_managers(id),

  record_date date not null,
  opening_stock decimal(10, 2),
  stock_received decimal(10, 2),
  stock_sold decimal(10, 2),
  closing_stock decimal(10, 2),

  expected_closing decimal(10, 2),
  shrinkage_litres decimal(10, 2),
  shrinkage_percentage decimal(5, 3),
  evaporation_rate decimal(5, 3),

  status varchar(50) default 'draft',
  submitted_at timestamp,
  submitted_by uuid references users(id),
  approved_at timestamp,
  approved_by uuid references users(id),

  version int default 1,
  notes text,
  created_at timestamp default now(),
  updated_at timestamp default now()
);

create index if not exists idx_fuel_pump_date on fuel_inventory(pump_id, record_date);
create index if not exists idx_fuel_org on fuel_inventory(org_id, record_date);

-- ============================================
-- CASH RECORDS (Shift-Based)
-- ============================================
create table if not exists cash_records (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references organizations(id) on delete cascade,
  pump_id uuid not null references pump_locations(id),
  manager_id uuid not null references branch_managers(id),

  shift_date date not null,
  shift_start_time varchar(5),
  shift_end_time varchar(5),

  card_sales decimal(12, 2) default 0,
  upi_sales decimal(12, 2) default 0,
  cash_sales decimal(12, 2) default 0,
  total_sales decimal(12, 2) generated always as
    (card_sales + upi_sales + cash_sales) stored,

  opening_cash decimal(12, 2),
  cash_received decimal(12, 2),
  expected_closing decimal(12, 2),
  actual_closing decimal(12, 2),
  cash_difference decimal(12, 2),

  status varchar(50) default 'pending_submission',
  submitted_at timestamp,
  submitted_by uuid references users(id),
  bank_deposited_at timestamp,
  bank_deposited_by uuid references users(id),
  bank_reference_no varchar(100),

  version int default 1,
  notes text,
  created_at timestamp default now(),
  updated_at timestamp default now()
);

create index if not exists idx_cash_pump_date on cash_records(pump_id, shift_date);
create index if not exists idx_cash_status on cash_records(status);

-- ============================================
-- EDIT REQUESTS (Strict Workflow - No Direct Delete)
-- ============================================
create table if not exists edit_requests (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references organizations(id) on delete cascade,

  record_type varchar(50) not null,
  record_id uuid not null,

  requested_by uuid not null references users(id),
  requested_at timestamp default now(),
  reason text,

  old_values jsonb not null,
  new_values jsonb not null,

  status varchar(50) default 'pending',
  reviewed_by uuid references users(id),
  reviewed_at timestamp,
  review_comments text,

  created_at timestamp default now(),
  updated_at timestamp default now()
);

create index if not exists idx_edit_requests_status on edit_requests(status);
create index if not exists idx_edit_requests_org on edit_requests(org_id, requested_at);

-- ============================================
-- NOTIFICATIONS (Email Alerts)
-- ============================================
create table if not exists notifications (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references organizations(id) on delete cascade,
  user_id uuid not null references users(id) on delete cascade,

  type varchar(50) not null,
  title varchar(255),
  message text,
  data jsonb,

  is_read boolean default false,
  email_sent boolean default false,
  sent_at timestamp default now(),
  email_sent_at timestamp,

  created_at timestamp default now()
);

create index if not exists idx_notifications_user on notifications(user_id, is_read);
create index if not exists idx_notifications_type on notifications(type);

-- ============================================
-- AUDIT LOGS (Compliance & Tracking)
-- ============================================
create table if not exists audit_logs (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references organizations(id) on delete cascade,
  user_id uuid references users(id),

  action varchar(100) not null,
  entity_type varchar(50),
  entity_id uuid,

  old_values jsonb,
  new_values jsonb,

  ip_address varchar(45),
  user_agent text,

  created_at timestamp default now()
);

create index if not exists idx_audit_logs_org on audit_logs(org_id, created_at);
create index if not exists idx_audit_logs_entity on audit_logs(entity_type, entity_id);

-- ============================================
-- ROW LEVEL SECURITY (Multi-tenancy)
-- NOTE: You can add detailed policies later based on JWT or org_id
-- ============================================
alter table if exists fuel_inventory enable row level security;
alter table if exists cash_records enable row level security;
alter table if exists edit_requests enable row level security;
alter table if exists notifications enable row level security;

