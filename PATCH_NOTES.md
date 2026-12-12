# Patch notes

## Included changes

- Removed the tracked `.env` from the patched tree, added `.env.example`, and ignored local environment files.
- Removed first-signup administrator promotion, the hard-coded email-based admin bypass, and the trigger that auto-confirmed every new account. The server-side user-creation route no longer confirms addresses automatically; it sends a signup confirmation email and the browser fallback uses Supabase email verification. New accounts need an administrator-assigned role; provision the initial admin using the trusted SQL procedure in `SECURITY_OPERATIONS.md`.
- Removed direct client-side `user_roles` table-write fallbacks; role changes use an administrator-checked RPC or the trusted server path. Cloud save failures are no longer reported as successful local-storage saves, and legacy backups are identified as browser-only.
- Added a static `/s/<token>` share page and rewrite. Share records are projected through an allowlist in SQL; contact fields and bank details are not returned by the public share RPC, including for older share rows. The share confirmation and public notice explicitly identify Additional notes and Payment policy as included customer-facing fields that must be reviewed before sharing.
- Added no-store caching and browser security headers in Render config and the server wrapper.
- Removed bank details from the starter quotation. Bank details are printed only when staff enters them for a specific quote.
- Corrected quote GST wording, cancellation date bands/refund wording, default Ahmedabad–Gandhinagar and Girnar itinerary notes, and the default hotel-night split.
- Added required-field checks for final customer actions, quote validity/travel-date checks, India timezone date generation, and a local-draft cleanup control.

## Required before deployment

1. Review the public Git history and rotate any private credential that may have been committed; deleting `.env` from the current tree does not erase prior commits. See `SECURITY_OPERATIONS.md`.
2. Apply `drizzle/migrations/0004_secure_bootstrap_and_shares.sql` to the existing Supabase project. Do not rely on the historical first-user bootstrap in earlier migrations.
3. Enable Supabase Auth email confirmation, allowlist the deployed studio redirect URL, confirm RLS policies, then provision the owner admin with the trusted SQL procedure.
4. Deploy the patched tree to Render and verify `/studio.html`, `/s/<valid-token>`, cache headers, and security headers.

## Validation performed here

- `npm test -- --reporter=dot`: **5 test files, 17 tests passed**.
- `npm run build`: passed. Vite reported a large client chunk and plugin timing warnings.
- `npx tsc --noEmit`: passed.
- `node --check` passed for the edited browser script and extracted inline scripts; `npx eslint src/routes/api/public/users.ts` passed.
- `render.yaml` parsed as YAML with the static share rewrite and security headers. PostgreSQL's SQL parser accepted 69 statements in `complete_supabase_setup.sql` and 16 in `0004_secure_bootstrap_and_shares.sql`; no live database execution was performed.
- `git diff --check` passed. Repository-wide `npm run lint` remains non-clean (1,133 errors and 6 warnings across 87 files, predominantly existing formatting/style violations); unrelated files were not mass-formatted.
- The environment is Node 20.20.2 while several resolved dependencies declare Node 22 or newer; tests and build succeeded here with engine warnings.
- No live deployment, Supabase migration, or authenticated workflow was performed.
