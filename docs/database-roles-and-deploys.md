# Database logins and safe deploys (client portal)

## Two database logins
| Login | Used by | Can do |
|---|---|---|
| `neondb_owner` (`DATABASE_URL`) | Migrations only, run by the owner in the Neon SQL editor | Everything, including changing table structure |
| `portal_runtime` (`PORTAL_DATABASE_URL`) | The live website, every request | Read and write data only |

`portal_runtime` cannot:
- create or change tables
- change roles or give itself more rights
- switch off the signature-evidence guards. Only a table's owner can, and the runtime login owns nothing.

The guards themselves still block any edit or delete of signature evidence. The role is created by `drizzle/roles/runtime_role.sql`, which is safe to run more than once. Tables added by future owner migrations are covered automatically.

The site uses `PORTAL_DATABASE_URL` when it is set, and otherwise falls back to `DATABASE_URL`.

**Rollback:** delete `PORTAL_DATABASE_URL` in Vercel and redeploy. Nothing else changes, and no role or credential is deleted.

## Production status (15 Dec 2026)
- `portal_runtime` is **live**. `PORTAL_DATABASE_URL` is set in Vercel (Production only, sensitive), and the site was redeployed.
- Neon `pg_stat_activity` showed the website's pooled connections as `portal_runtime`. The owner login appeared only in the Neon SQL editor.
- Checked on the live database:
  - The role owns 0 objects, has no create or role rights and no memberships, and has data access to all 24 tables.
  - All three append-only guards are enabled.
- Backups: Neon point-in-time restore (6-hour window on the current plan). There are no scheduled snapshots, because the plan does not include them.
- The owner credentials (`DATABASE_URL`) are unchanged and are used for migrations only.
- Do not reset the `portal_runtime` password again unless it is being rotated on purpose. If it is, update `PORTAL_DATABASE_URL` and redeploy straight away.

## Switching the live site to the runtime login (owner steps)
1. Neon: open SQL Editor on branch `main`, database `neondb`.
2. Set a password for `portal_runtime`. Generate it in a password manager and keep it there.
3. In Neon, open **Connect**, choose role `portal_runtime` and pooled connection, and copy the connection string.
4. In Vercel, open Project `usuk-accountants`, then Settings, then Environment Variables. Add `PORTAL_DATABASE_URL` for **Production only**, paste the string, and save.
5. In Vercel, go to Deployments, open the latest production deployment, and click **Redeploy**.
6. Check:
   - The staff portal and the client portal both load.
   - A new draft request saves.
   - In the Neon SQL editor, `select usename, count(*) from pg_stat_activity where datname='neondb' group by 1` shows `portal_runtime`.
7. If anything fails, delete `PORTAL_DATABASE_URL` and redeploy. The site is back on the old login within minutes.

## Deploying a change that needs a database update
The rule: **the database update goes live first, then the code.** Every migration in `drizzle/` is written to be additive, so the old code keeps working on the new database. The reverse is not true: new code on the old database breaks the pages that use the new tables.

1. **Prepare.** Write the change and its migration. The migration must be additive only: new tables, nullable columns, `IF NOT EXISTS` and `ON CONFLICT DO NOTHING`.
2. **Test.**
   - Apply the migration twice to a disposable local database.
   - Run the full test suite as `portal_runtime`, so a missing permission shows up.
3. **Open the PR** and mark its title `NEEDS DB MIGRATION – do not merge`. Nobody merges a PR with that title.
4. **Recovery point.** Note the time, or create a snapshot. Neon keeps 6 hours of history.
5. **Apply the migration** in the Neon SQL editor as the owner.
6. **Verify.** Run a read-only query confirming the new tables and columns, and that existing record counts are unchanged.
7. **Merge.** Remove the title marker, wait for the checks to pass, then merge.
8. **Verify production.**
   - Confirm the Vercel production deployment shows Ready.
   - Load the affected pages.
   - Run one test with the synthetic client CL-0019.
9. **Rollback.**
   - Code: use Revert on the PR in GitHub.
   - Data: additive migrations are left in place, because they are harmless to the old code.
   - Neon point-in-time restore is the last resort only, and needs the owner's approval.
