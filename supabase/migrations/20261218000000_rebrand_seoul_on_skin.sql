-- The store is now SEOUL ON SKIN and every shop address is seoulonskin.shop@gmail.com.
-- The site domain (youthroom.shop) is left as it is: it is still the live address.

-- 1) Owner account: admin roles now belong to seoulonskin.shop@gmail.com only.
CREATE OR REPLACE FUNCTION private.owner_email()
RETURNS text LANGUAGE sql IMMUTABLE
AS $$ SELECT 'seoulonskin.shop@gmail.com'::text $$;

DELETE FROM public.user_roles r
USING auth.users u
WHERE r.user_id = u.id
  AND r.role IN ('admin'::public.app_role, 'master_admin'::public.app_role)
  AND lower(u.email) <> private.owner_email();

-- If the owner has already signed in, grant the roles now; otherwise the sign-in trigger does it.
INSERT INTO public.user_roles (user_id, role)
SELECT u.id, granted.role
FROM auth.users u
CROSS JOIN (VALUES ('admin'::public.app_role), ('master_admin'::public.app_role)) AS granted(role)
WHERE lower(u.email) = private.owner_email() AND u.email_confirmed_at IS NOT NULL
ON CONFLICT (user_id, role) DO NOTHING;

DELETE FROM public.admin_whitelist WHERE email <> private.owner_email();
INSERT INTO public.admin_whitelist (email, note)
VALUES (private.owner_email(), 'owner')
ON CONFLICT (email) DO NOTHING;

-- 2) Saved site settings (SEO, seller details, design texts, FAQ): replace the old names and email.
UPDATE public.site_settings
SET settings = regexp_replace(
      regexp_replace(settings::text, 'youthroom(\.shop)?@gmail\.com', 'seoulonskin.shop@gmail.com', 'gi'),
      '(?<![/.@\w])(youthroom|bloom\s*&\s*grace|bloomgrace)(?![.\w])', 'SEOUL ON SKIN', 'gi'
    )::jsonb;

UPDATE public.site_settings
SET settings = jsonb_set(settings, '{businessName}', '"SEOULONSKIN(서울온스킨)"')
WHERE id = 'default';

-- 3) Payment details: old business / holder names become SEOUL ON SKIN.
UPDATE public.payment_settings
SET business_name = 'SEOUL ON SKIN'
WHERE business_name IS NULL OR business_name ~* '(youthroom|bloom\s*&\s*grace|bloomgrace)';

UPDATE public.payment_settings
SET account_holder = 'SEOUL ON SKIN'
WHERE account_holder ~* '(youthroom|bloom\s*&\s*grace|bloomgrace)';
