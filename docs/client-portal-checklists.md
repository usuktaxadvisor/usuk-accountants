# Document checklists and bulk requests (client portal)

## What it does
- **Four ways to request a document** (client > Requests):
  - Save as draft: private to staff. The client sees nothing and gets no email.
  - Create without email: visible in the client's portal, no email.
  - Request and email client: visible, with one email for that one item.
  - Send checklist email: one email listing every item you tick.
- **Create multiple requests**: up to 100 rows in one batch, built by hand or from a template. You can add, remove, duplicate and reorder rows, and use a common due date or each row's own date. Saving is all-or-nothing: one invalid row means nothing is saved.
- **Checklist templates** (top menu): create, edit, duplicate, archive and restore. Templates are starting points only. Check years and wording for each client before publishing.
- **Client checklist**:
  - A progress line ("X of Y requirements completed").
  - Seven statuses: Awaiting documents, Partially received, Submitted, Under review, Additional information required, Accepted, Not applicable.
  - Multiple uploads per item.
  - Staff feedback shown to the client.
  - A "Can't provide this document?" note, which goes to staff for review.
- **Notification history** on each client's Requests page: the time sent, recipient, number of items and delivery status, with a Retry button for failed emails.
- **Duplicate protection**: every email has a one-time key. Double clicks, refreshes and retries can never send the same email twice.

## Emails
- **One checklist email = one email**, however many items are ticked.
- **What the email shows**: document titles and due dates only. Instructions and personal details stay inside the portal.
- **Reminders**: these list outstanding items only.

## Automatic reminders: OFF
- The 7 days before, 3 days before, on the due date and 3 days after settings can be chosen per client, but nothing is sent.
- Two things keep them off:
  1. The firm-wide switch `REQUEST_REMINDERS_ENABLED` is not set.
  2. No scheduled job has been added.
- Turning them on needs the owner's approval, then both changes.

## Database change (migration 0007, additive only)
- Two new statuses: `PARTIAL` and `NOT_APPLICABLE`.
- Six nullable columns on `document_requests`.
- Four new tables: `document_request_drafts`, `request_notifications`, `request_templates` and `client_reminder_settings`.
- Twelve starter templates.
- Nothing existing is changed or removed, and the migration is safe to run twice.

## Rollback
1. Revert the pull request in GitHub. The previous code works with the new tables and columns left in place.
2. Only if items were set to the new statuses, run before reverting:
   `UPDATE document_requests SET status='UNDER_REVIEW' WHERE status='PARTIAL';`
   `UPDATE document_requests SET status='COMPLETED' WHERE status='NOT_APPLICABLE';`
3. The new tables can stay. Remove them only with separate approval.

## Production verification (15 Dec 2026)
All tests used the synthetic client CL-0019 and the test address hello+portaltest@usukaccountants.com.
- 9 drafts sent 0 emails. 9 silent publishes sent 0 emails.
- A 9-item checklist sent exactly 1 email, including when Send was clicked three times.
- 50 requests in one batch worked.
- Individual and common due dates were correct.
- A single "Request and email client" sent 1 email.
- The client side was tested live:
  - Two PDFs were uploaded against one request.
  - The "can't provide" note reached staff, and staff feedback reached the client.
  - The request was accepted, and progress went 0/69, then 0/69 with 1 with the team, then 1/69.
  - The client could not see a private draft.
- Cross-client isolation, tested on the test copy with two synthetic clients while running as `portal_runtime`: client A could not open client B's document (404), note on B's request (refused), upload to it (404), or open staff pages.
- Live and signed out: document files and upload return 401, and staff pages redirect to sign-in.
- Staff pages showed no sideways scrolling at 390 px and 768 px.
- Automatic reminders are off: the flag is not set and there is no cron.
- CL-0019 is archived with the reason "Test / synthetic record". It can be restored from its page; logins stay suspended until re-enabled.

## The always-open "Other documents" box (17 Dec 2026)
**Why it exists.** A client could only upload against a request that was still open. Once every item on their list was accepted, the upload buttons disappeared, so a client who was asked for something by email had nowhere to put it. Two clients reported this in the same week.

**What the client sees.** Under "Documents we need from you" there is now a box called "Anything else to send us?". It has an upload button that is always there, whatever the state of the checklist, and it lists what the client has already sent through it.

**What staff see.** The first time a client uses the box, the portal creates one request for that client called **Other documents**. It behaves like any other request:
- a new upload moves it to "Submitted, to check", so it appears in the review queue and staff are emailed as usual;
- the files are filed in the client's Drive folder and recorded in the audit log;
- staff can accept it, or set "Additional information required" with a note, and the client sees the note in the box;
- the client can keep uploading to it at any time, including after it has been accepted.

**What it does not do.**
- It is not counted in "Document progress", for the client or for staff.
- It is never shown as outstanding and is never included in a reminder, because nothing is being asked for.
- It sends no email to the client.

**Staff do not need to do anything** to switch it on, and no longer need to add a request just to give a client somewhere to upload. A numbered request is still the right choice when a specific document is needed by a date.

**Technical notes.** No database change. The request is an ordinary `document_requests` row marked `category = 'GENERAL_UPLOAD'`, created on first use under a per-client lock (`src/lib/portal/general-upload.ts`). The browser sends the key `general` instead of a request id, and the server resolves it for the signed-in client only. Tests: `tests/general-upload.test.ts` and `tests/general-upload-db.integration.test.ts`.

**Rollback.** Revert the PR. Any "Other documents" requests already created stay as normal requests with their files, so nothing a client sent is lost.

## Step-by-step: request documents for a new client
1. Open the client, then **Requests**, then **Create multiple requests**.
2. Choose a template and click **Replace the list**, or type the rows yourself.
3. Edit each title and instruction for this client, then set the common due date.
4. Click **Save all as drafts**. The client sees nothing yet.
5. Click **Send checklist email**. Tick the items, check the subject and wording, then click **Preview email**.
6. Click **Publish and send one email** and confirm. The drafts go live and the client gets exactly one email.
7. Check **Notification history** shows "Sent". If it shows "Failed", click **Retry**.
