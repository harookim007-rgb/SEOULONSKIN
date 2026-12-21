-- Inquiry conversations (2026-12-21).
-- A follow-up message from the customer is a new row whose parent_id is the first message
-- of the conversation, so one inquiry keeps its whole history. The email results are kept
-- so the admin can see whether the shop notice and the reply email actually went out.
-- Adds columns only: no existing row or column changes.

alter table public.inquiries add column if not exists parent_id uuid references public.inquiries(id) on delete set null;
alter table public.inquiries add column if not exists notify_status text;       -- shop notice email: sent | failed
alter table public.inquiries add column if not exists notify_error text;
alter table public.inquiries add column if not exists reply_email_status text;  -- reply email to the customer: sent | failed
alter table public.inquiries add column if not exists reply_email_error text;

create index if not exists inquiries_parent_id_idx on public.inquiries(parent_id);
