-- Security hardening for existing Supabase projects.
-- Apply in the Supabase SQL Editor or through the project's trusted migration process.

-- Roles come only from public.user_roles. Remove the email-based admin bypass and
-- prevent non-admin callers from probing roles for other user IDs.
create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean
language plpgsql
stable
security definer
set search_path = public, auth
as $$
declare
  _caller uuid := auth.uid();
  _caller_is_admin boolean := false;
begin
  if _caller is null then
    return false;
  end if;

  if _user_id is distinct from _caller then
    select exists(
      select 1 from public.user_roles
      where user_id = _caller and role = 'admin'
    ) into _caller_is_admin;
    if not _caller_is_admin then
      raise exception 'Not authorized to inspect another account role.';
    end if;
  end if;

  return exists(
    select 1 from public.user_roles
    where user_id = _user_id and role = _role
  );
end;
$$;

-- Disable self-claim bootstrap. A trusted owner must grant the first admin via SQL.
drop function if exists public.claim_initial_admin();

-- New signups receive a profile only; they receive no team role until an admin grants one.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles(id, username, legacy_username)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'username', new.email),
    new.raw_app_meta_data->>'legacy_username'
  )
  on conflict do nothing;
  return new;
end;
$$;

-- Stop automatically confirming every signup. Supabase email confirmation must remain enabled.
drop trigger if exists on_auth_user_auto_confirm on auth.users;
drop function if exists public.handle_auto_confirm_user();

-- Share links intentionally expose only a customer-facing allowlist. Existing share rows
-- are projected through the same allowlist by get_share(), so old links are protected too.
create extension if not exists pgcrypto with schema extensions;

create or replace function public.share_snapshot(_body jsonb)
returns jsonb
language sql
immutable
set search_path = pg_catalog, public
as $$
  select jsonb_strip_nulls(jsonb_build_object(
    'id', _body->'id',
    'no', _body->'no',
    'type', _body->'type',
    'cust', _body->'cust',
    'pkg', _body->'pkg',
    'route', _body->'route',
    'dur', _body->'dur',
    'start', _body->'start',
    'end', _body->'end',
    'valid', _body->'valid',
    'pax', _body->'pax',
    'pp', _body->'pp',
    'ppNote', _body->'ppNote',
    'gst', _body->'gst',
    'tcs', _body->'tcs',
    'disc', _body->'disc',
    'svc', _body->'svc',
    'days', _body->'days',
    'stays', _body->'stays',
    'inc', _body->'inc',
    'exc', _body->'exc',
    'extraServices', _body->'extraServices',
    'can', _body->'can',
    'notes', _body->'notes',
    'pay', _body->'pay'
  ));
$$;
revoke all on function public.share_snapshot(jsonb) from public, anon, authenticated;

create or replace function public.create_share(_id text)
returns jsonb
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  _body jsonb;
  _token text;
  _exp timestamptz := now() + interval '7 days';
begin
  if public.current_role_name() is null or public.current_role_name() not in ('admin', 'editor') then
    raise exception 'Editor or admin required.';
  end if;
  select body into _body from public.documents where id = _id;
  if _body is null then
    raise exception 'Save the document to cloud first.';
  end if;

  _body := public.share_snapshot(_body);
  _token := translate(encode(extensions.gen_random_bytes(32), 'base64'), '+/=', '-_');
  insert into public.shares(token_hash, body, expires_at, created_by)
  values (encode(extensions.digest(_token, 'sha256'), 'hex'), _body, _exp, public.actor_name());
  insert into public.audit_log(actor, action, detail)
  values (public.actor_name(), 'share.create', _id);
  return jsonb_build_object('path', '/s/' || _token, 'expires', extract(epoch from _exp)::bigint);
end;
$$;

create or replace function public.get_share(_token text)
returns jsonb
language sql
stable
security definer
set search_path = public, extensions
as $$
  select public.share_snapshot(s.body)
  from public.shares s
  where s.token_hash = encode(extensions.digest(_token, 'sha256'), 'hex')
    and s.expires_at > now()
    and not s.revoked
$$;

-- Preserve the intended roles while ensuring the public client can call only the
-- redacted share endpoint. Existing function grants for app functions remain in place.
revoke all on function public.get_share(text) from public;
grant execute on function public.get_share(text) to anon, authenticated;
revoke all on function public.create_share(text) from public, anon;
grant execute on function public.create_share(text) to authenticated;
revoke all on function public.has_role(uuid, public.app_role) from public, anon;
grant execute on function public.has_role(uuid, public.app_role) to authenticated;

-- Trusted initial-admin bootstrap (run manually in Supabase SQL Editor after owner signup):
-- DO $$ DECLARE owner_id uuid; BEGIN
--   SELECT id INTO owner_id FROM auth.users WHERE lower(email)=lower('owner@example.com');
--   IF owner_id IS NULL THEN RAISE EXCEPTION 'Owner account not found'; END IF;
--   DELETE FROM public.user_roles WHERE user_id=owner_id;
--   INSERT INTO public.user_roles(user_id,role) VALUES(owner_id,'admin'::public.app_role);
-- END $$;
