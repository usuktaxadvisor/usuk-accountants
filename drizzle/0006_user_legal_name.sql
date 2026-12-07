-- Legal signing name (feat/portal-legal-name). Purely additive: one nullable column, no backfill, no change to
-- any existing row, constraint or trigger. NULL means "not recorded" and keeps today's behaviour (the signature
-- name is first name + last name). APPLY THIS BEFORE the code that reads the column is deployed.
ALTER TABLE "users" ADD COLUMN IF NOT EXISTS "legal_name" text;
