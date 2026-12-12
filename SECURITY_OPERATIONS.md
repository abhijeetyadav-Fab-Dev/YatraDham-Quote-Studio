# Security operations

## Public repository credential hygiene

`.env` is intentionally excluded from Git. Use `.env.example` as a template and store deployment configuration in Render's environment settings. Do not put a Supabase service-role key, database password, email-provider secret, or other private credential in browser code or Git.

The repository currently has a committed `.env` in its public history. Removing it from the latest source does **not** remove it from old commits. Before using this patch:

1. Review the full Git history and deployment settings for private credentials. Rotate any credential that is private or was ever exposed; a Supabase publishable/anon key is intended to be public, but a service-role key is not.
2. Purge the file from every branch and tag using `git filter-repo` (or another history-rewrite tool), then force-push the cleaned history and coordinate the rewrite with collaborators. Do this only after rotating affected credentials.
3. Confirm the public repository no longer contains `.env` in the current tree or history.

## Initial administrator provisioning

Self-signup does not grant an app role. The first administrator must be assigned by a trusted operator in the Supabase SQL Editor after the owner has created and confirmed their account. Replace the email below with the owner's verified account:

```sql
DO $$
DECLARE owner_id uuid;
BEGIN
  SELECT id INTO owner_id
  FROM auth.users
  WHERE lower(email) = lower('owner@example.com');

  IF owner_id IS NULL THEN
    RAISE EXCEPTION 'Create and confirm the owner account before bootstrapping admin.';
  END IF;

  DELETE FROM public.user_roles WHERE user_id = owner_id;
  INSERT INTO public.user_roles(user_id, role)
  VALUES (owner_id, 'admin'::public.app_role);
END $$;
```

Apply `drizzle/migrations/0004_secure_bootstrap_and_shares.sql` to an existing Supabase project. For a new project, use the updated `drizzle/migrations/complete_supabase_setup.sql`, then run the owner-only SQL above. Enable Supabase Auth email confirmation and allowlist the deployed studio redirect URL; the server-side account-creation path sends signup verification email and does not confirm addresses automatically. Confirm RLS is enabled, and test with a non-admin account before inviting the team.

## Render deployment

The app is a static Render site. Apply the updated `render.yaml` and `public/_redirects`, redeploy, then verify the response headers and the `/s/<share-token>` route on the deployed domain. The source ZIP does not deploy itself; publish it through the connected Render service/repository after reviewing the changes.
