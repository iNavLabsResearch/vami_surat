-- Seed script to register the VAMI software owner inside the app schema.
-- Run this AFTER applying schema.sql.

with tmp_vami_org as (
  insert into organizations (name, email, city, state, gst_number)
  values ('VAMI Software', 'vami.software@gmail.com', 'Surat', 'Gujarat', null)
  on conflict (email) do update set
    name = excluded.name
  returning id
)

insert into users (org_id, email, password_hash, role, full_name, is_active)
select
  id as org_id,
  'vami.software@gmail.com' as email,
  'seeded-vami-owner' as password_hash,
  'software_owner' as role,
  'VAMI Software Owner' as full_name,
  true as is_active
from tmp_vami_org
on conflict (email) do update set
  role = excluded.role,
  is_active = excluded.is_active;

