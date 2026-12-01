-- Bind administrator authorization to provisioned Supabase Auth identities.
ALTER TABLE public.admin_users
  ADD COLUMN IF NOT EXISTS auth_user_id UUID REFERENCES auth.users (id) ON DELETE CASCADE;

INSERT INTO public.admin_users (email, role_label)
SELECT 'adebowale@portfolio.com', 'owner'
FROM auth.users
WHERE lower(auth.users.email) = 'adebowale@portfolio.com'
ON CONFLICT (email) DO UPDATE
SET role_label = 'owner';

DELETE FROM public.admin_users
WHERE email <> 'adebowale@portfolio.com';

UPDATE public.admin_users AS admin
SET auth_user_id = auth_user.id
FROM auth.users AS auth_user
WHERE admin.email = 'adebowale@portfolio.com'
  AND lower(auth_user.email) = admin.email;

DO $$
BEGIN
  IF EXISTS (
    SELECT 1
    FROM public.admin_users
    WHERE auth_user_id IS NULL
  ) THEN
    RAISE EXCEPTION
      'Every admin_users row must match a provisioned Supabase Auth user by email before applying this migration.';
  END IF;
END;
$$;

CREATE UNIQUE INDEX IF NOT EXISTS admin_users_auth_user_id_uidx
  ON public.admin_users (auth_user_id);

ALTER TABLE public.admin_users
  ALTER COLUMN auth_user_id SET NOT NULL;

CREATE OR REPLACE FUNCTION public.is_authorized_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.admin_users
    WHERE auth_user_id = auth.uid()
  );
$$;
