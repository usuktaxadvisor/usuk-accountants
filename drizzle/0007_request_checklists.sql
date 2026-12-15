-- Document checklists: drafts, bulk requests, one consolidated email, templates and reminder settings.
-- Purely additive and safe to apply before the code that uses it is deployed:
--   * two new values on the request_status enum (no existing row changes),
--   * six new NULLABLE columns on document_requests (existing rows keep NULL, old code ignores them),
--   * four new tables, and starter checklist templates (inserted only if a template of that name is absent).
-- Drafts live in their own table, so a draft can never be shown to a client or accept an upload.
-- Rollback: see docs/client-portal-checklists.md.

ALTER TYPE "request_status" ADD VALUE IF NOT EXISTS 'PARTIAL';--> statement-breakpoint
ALTER TYPE "request_status" ADD VALUE IF NOT EXISTS 'NOT_APPLICABLE';--> statement-breakpoint

ALTER TABLE "document_requests" ADD COLUMN IF NOT EXISTS "staff_feedback" text;--> statement-breakpoint
ALTER TABLE "document_requests" ADD COLUMN IF NOT EXISTS "client_note" text;--> statement-breakpoint
ALTER TABLE "document_requests" ADD COLUMN IF NOT EXISTS "client_note_at" timestamp with time zone;--> statement-breakpoint
ALTER TABLE "document_requests" ADD COLUMN IF NOT EXISTS "batch_id" uuid;--> statement-breakpoint
ALTER TABLE "document_requests" ADD COLUMN IF NOT EXISTS "sort_order" integer;--> statement-breakpoint
ALTER TABLE "document_requests" ADD COLUMN IF NOT EXISTS "last_notified_at" timestamp with time zone;--> statement-breakpoint

CREATE TABLE IF NOT EXISTS "document_request_drafts" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"client_id" uuid NOT NULL REFERENCES "clients"("id"),
	"batch_id" uuid,
	"title" text NOT NULL,
	"instructions" text,
	"deadline" timestamp with time zone,
	"sort_order" integer DEFAULT 0 NOT NULL,
	"created_by_id" uuid REFERENCES "users"("id"),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "document_request_drafts_client_idx" ON "document_request_drafts" ("client_id", "sort_order");--> statement-breakpoint

CREATE TABLE IF NOT EXISTS "request_notifications" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"client_id" uuid NOT NULL REFERENCES "clients"("id"),
	"kind" text NOT NULL,
	"idempotency_key" text NOT NULL,
	"request_ids" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"subject" text NOT NULL,
	"recipient" text NOT NULL,
	"status" text DEFAULT 'SENDING' NOT NULL,
	"attempts" integer DEFAULT 1 NOT NULL,
	"provider_id" text,
	"html" text,
	"error" text,
	"created_by_id" uuid REFERENCES "users"("id"),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"sent_at" timestamp with time zone,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS "request_notifications_key_uq" ON "request_notifications" ("idempotency_key");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "request_notifications_client_idx" ON "request_notifications" ("client_id", "created_at");--> statement-breakpoint

CREATE TABLE IF NOT EXISTS "request_templates" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" text NOT NULL,
	"service" text,
	"description" text,
	"items" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"archived_at" timestamp with time zone,
	"created_by_id" uuid REFERENCES "users"("id"),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS "request_templates_name_uq" ON "request_templates" ("name");--> statement-breakpoint

CREATE TABLE IF NOT EXISTS "client_reminder_settings" (
	"client_id" uuid PRIMARY KEY NOT NULL REFERENCES "clients"("id"),
	"enabled" integer DEFAULT 0 NOT NULL,
	"offsets" jsonb DEFAULT '[7,3,0,-3]'::jsonb NOT NULL,
	"updated_by_id" uuid REFERENCES "users"("id"),
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);--> statement-breakpoint

-- Starter checklists. Plain document-gathering lists only: no client data, no tax conclusions.
-- Staff review and tailor each one for the client and tax years before publishing.
INSERT INTO "request_templates" ("name", "service", "description", "items") VALUES
('IRS Streamlined Filing', 'STREAMLINED', 'Starter checklist. Review and tailor the years before use.', '[
 {"title":"Passport photo pages","instructions":"A clear photo or scan of the photo page of your US passport and any other passport you hold. If one has expired, please still send it."},
 {"title":"Proof of address","instructions":"One bank statement or utility bill dated within the last three months, showing your name and home address."},
 {"title":"Social Security number","instructions":"A photo of your Social Security card, or any US document that shows your Social Security number."},
 {"title":"Personal details note","instructions":"A short note with your date of birth, the date you moved to the UK, the date of any marriage, your spouse''s full name and date of birth, and the names and dates of birth of any children."},
 {"title":"Employment income: P60s and December payslips","instructions":"Your P60s and your December payslip for each year we are covering, so we can work out your pay for each calendar year."},
 {"title":"UK tax calculations","instructions":"Your SA302 tax calculations and tax year overviews for the years we are covering, if you filed Self Assessment returns."},
 {"title":"Bank, savings and investment statements","instructions":"For each account held outside the US: statements showing the highest balance in each calendar year, plus the bank''s name and address and the account number. For joint accounts, the joint holder''s full name."},
 {"title":"Pension statements","instructions":"Annual statements for each pension, showing the value each year, with the provider''s name and address and your policy or member number."},
 {"title":"Why the returns were missed","instructions":"A short note in your own words: where you were born and when you came to the UK, why you did not know you needed to file US returns, how and when you found out, and what you did next."},
 {"title":"Any previous US returns or FBARs","instructions":"Copies of any US tax returns or foreign account reports you have filed before, and any letters from the IRS. If there are none, mark this as not applicable."}
]'::jsonb),
('US Individual Tax Return', 'US_RETURN', 'Starter checklist. Review and tailor the tax year before use.', '[
 {"title":"Last filed US tax return","instructions":"A copy of the most recent US federal return you filed, if any."},
 {"title":"Employment income","instructions":"Your P60 and December payslip for the year, or Form W-2 if you were paid in the US."},
 {"title":"Investment and interest statements","instructions":"Year-end statements and any Forms 1099 for bank interest, dividends and investment sales."},
 {"title":"UK tax paid","instructions":"Your UK tax calculation (SA302) or P60 showing the UK tax paid for the period."},
 {"title":"Foreign accounts list","instructions":"A list of every account held outside the US with the bank name, account number and highest balance in the year."},
 {"title":"Pension statements","instructions":"Annual statements for each pension, showing contributions and the value at the year end."},
 {"title":"Any other income","instructions":"Details of any self-employment, rental or other income in any country. If there is none, mark this as not applicable."}
]'::jsonb),
('UK Self Assessment', 'UK_SA', 'Starter checklist. Review and tailor the tax year before use.', '[
 {"title":"Employment documents","instructions":"Your P60, any P45 and any P11D for the tax year."},
 {"title":"Self-employment records","instructions":"Your income and expense records for the tax year. If you are not self-employed, mark this as not applicable."},
 {"title":"Rental income and expenses","instructions":"Rent received and the costs paid for each property. If you have no rental income, mark this as not applicable."},
 {"title":"Interest and dividends","instructions":"Annual interest and dividend statements from your banks and investment platforms, including overseas ones."},
 {"title":"Pension contributions and Gift Aid","instructions":"Statements of personal pension contributions and a list of Gift Aid donations made in the tax year."},
 {"title":"Overseas income","instructions":"Details of any income from outside the UK and any foreign tax paid on it."},
 {"title":"Previous return","instructions":"Your last Self Assessment return or SA302 tax calculation, if you filed one."}
]'::jsonb),
('Combined US and UK Tax Returns', 'US_UK', 'Starter checklist. Review and tailor the years before use.', '[
 {"title":"Passport photo pages","instructions":"A clear photo or scan of the photo page of each passport you hold."},
 {"title":"Employment documents","instructions":"Your P60, December payslip and any P11D, or Form W-2 for US employment."},
 {"title":"Interest, dividend and investment statements","instructions":"Annual statements and any Forms 1099 from every bank and investment platform, in any country."},
 {"title":"Pension statements","instructions":"Annual statements for each UK and US pension or retirement account."},
 {"title":"Foreign accounts list","instructions":"Every account held outside the US with the bank name, account number and highest balance in each calendar year."},
 {"title":"Previous returns","instructions":"Your last UK Self Assessment return or SA302, and your last US federal return."},
 {"title":"Any other income","instructions":"Details of any self-employment, rental or other income in any country. If there is none, mark this as not applicable."}
]'::jsonb),
('FBAR', 'FBAR', 'Starter checklist. Review and tailor the years before use.', '[
 {"title":"List of accounts outside the US","instructions":"For each account: the bank''s name and address, the account number and the type of account."},
 {"title":"Highest balance statements","instructions":"Statements showing the highest balance in each calendar year we are covering, for every account on the list."},
 {"title":"Joint owners","instructions":"For any joint account, the joint holder''s full name and address."},
 {"title":"Accounts you can sign on but do not own","instructions":"Details of any account where you have signing authority, for example a business or family account. If there are none, mark this as not applicable."}
]'::jsonb),
('FATCA (Form 8938)', 'FATCA', 'Starter checklist. Review and tailor the years before use.', '[
 {"title":"Foreign financial assets list","instructions":"Every account, pension, investment and policy held outside the US, with the provider''s name and address."},
 {"title":"Year-end and highest values","instructions":"Statements showing the value at the end of the year and the highest value during the year for each asset."},
 {"title":"Income from these assets","instructions":"Interest, dividends, gains or distributions received from each asset during the year."}
]'::jsonb),
('Form 5471', 'FORM_5471', 'Starter checklist. Review and tailor the company and years before use.', '[
 {"title":"Company registration documents","instructions":"The certificate of incorporation and the current register of shareholders."},
 {"title":"Ownership details","instructions":"Each shareholder''s name, nationality and percentage held, with any changes during the year."},
 {"title":"Financial statements","instructions":"The company''s profit and loss account and balance sheet for the accounting period."},
 {"title":"Company tax return","instructions":"The corporation tax return and computations for the period."},
 {"title":"Transactions with shareholders","instructions":"Details of salaries, dividends, loans and any other payments between the company and its shareholders or related companies."},
 {"title":"Directors and officers","instructions":"The names and addresses of the directors and company secretary."}
]'::jsonb),
('Form 5472', 'FORM_5472', 'Starter checklist. Review and tailor the company and year before use.', '[
 {"title":"Formation documents","instructions":"The company''s formation documents and the IRS letter confirming its EIN."},
 {"title":"Owner details","instructions":"The foreign owner''s full name or company name, address, country and tax reference."},
 {"title":"Bank statements","instructions":"The company''s bank statements for the full tax year."},
 {"title":"Transactions with the owner","instructions":"Every amount paid in or taken out by the owner during the year: contributions, distributions, loans and payments for services or goods."}
]'::jsonb),
('Form 3520', 'FORM_3520', 'Starter checklist. Review and tailor the year before use.', '[
 {"title":"Gift or inheritance details","instructions":"For each gift or inheritance received from outside the US: the giver''s name, your relationship, the date and the amount."},
 {"title":"Evidence of the transfer","instructions":"Bank statements or letters showing when and how the money or property was received."},
 {"title":"Trust documents","instructions":"If a trust is involved: the trust deed and the trust statements for the year. If not, mark this as not applicable."}
]'::jsonb),
('Form 8621', 'FORM_8621', 'Starter checklist. Review and tailor the funds and years before use.', '[
 {"title":"List of non-US funds","instructions":"Every fund, ETF or similar investment held outside the US, with the platform and account it sits in."},
 {"title":"Purchase and sale history","instructions":"Contract notes or a transaction report showing each purchase and sale with dates and amounts."},
 {"title":"Distributions and year-end values","instructions":"Annual statements showing distributions received and the value of each fund at the year end."},
 {"title":"Previous Forms 8621","instructions":"Copies of any Forms 8621 filed in earlier years. If none, mark this as not applicable."}
]'::jsonb),
('UK Limited Company Accounts', 'UK_COMPANY', 'Starter checklist. Review and tailor the accounting period before use.', '[
 {"title":"Bank statements","instructions":"Statements for every company bank account covering the whole accounting period."},
 {"title":"Sales records","instructions":"Sales invoices or a sales report for the period, and a list of amounts owed to the company at the year end."},
 {"title":"Purchase and expense records","instructions":"Purchase invoices and receipts, and a list of amounts the company owed at the year end."},
 {"title":"Payroll records","instructions":"Payroll summaries and any P11Ds for the period. If there is no payroll, mark this as not applicable."},
 {"title":"Director''s loan account","instructions":"Details of any money paid in or taken out by directors other than salary and dividends."},
 {"title":"Assets bought or sold","instructions":"Invoices for any equipment, vehicles or other assets bought or sold during the period."},
 {"title":"Previous year accounts","instructions":"The company''s last filed accounts, if this is not its first year."}
]'::jsonb),
('Corporation Tax', 'CORP_TAX', 'Starter checklist. Review and tailor the accounting period before use.', '[
 {"title":"Statutory accounts","instructions":"The final accounts for the accounting period."},
 {"title":"Previous return and computations","instructions":"The last corporation tax return and computations filed for the company."},
 {"title":"Assets bought","instructions":"Invoices for equipment, vehicles and other assets bought in the period."},
 {"title":"Dividends and loans to shareholders","instructions":"Dividends declared and any loans to shareholders or directors outstanding at the year end."},
 {"title":"Losses brought forward","instructions":"Details of any trading or other losses carried forward from earlier periods. If none, mark this as not applicable."}
]'::jsonb)
ON CONFLICT ("name") DO NOTHING;
