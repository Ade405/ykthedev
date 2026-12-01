-- Server-backed login throttle for the portfolio owner.
CREATE TABLE IF NOT EXISTS public.admin_login_attempts (
  email TEXT PRIMARY KEY,
  attempt_count INTEGER NOT NULL DEFAULT 0 CHECK (attempt_count >= 0),
  window_started_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.admin_login_attempts ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.check_admin_login_attempt(p_email TEXT)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_email TEXT := lower(trim(coalesce(p_email, '')));
  v_attempt_count INTEGER;
  v_window_started TIMESTAMPTZ;
  v_retry_seconds INTEGER;
BEGIN
  IF v_email <> 'adebowale@portfolio.com' THEN
    RETURN jsonb_build_object('allowed', false, 'reason', 'unauthorized_admin', 'retry_after_seconds', 3600);
  END IF;

  INSERT INTO public.admin_login_attempts (email, attempt_count, window_started_at, updated_at)
  VALUES (v_email, 1, now(), now())
  ON CONFLICT (email) DO UPDATE
  SET
    attempt_count = CASE
      WHEN window_started_at <= now() - interval '1 hour' THEN 1
      ELSE attempt_count + 1
    END,
    window_started_at = CASE
      WHEN window_started_at <= now() - interval '1 hour' THEN now()
      ELSE window_started_at
    END,
    updated_at = now()
  RETURNING attempt_count, window_started_at
  INTO v_attempt_count, v_window_started;

  IF v_attempt_count > 5 THEN
    v_retry_seconds := greatest(
      1,
      ceil(extract(epoch from (v_window_started + interval '1 hour' - now())))::integer
    );
    RETURN jsonb_build_object(
      'allowed', false,
      'reason', 'rate_limit',
      'retry_after_seconds', v_retry_seconds
    );
  END IF;

  RETURN jsonb_build_object(
    'allowed', true,
    'attempts_remaining', greatest(0, 5 - v_attempt_count),
    'retry_after_seconds', 0
  );
END;
$$;

CREATE OR REPLACE FUNCTION public.reset_admin_login_attempt(p_email TEXT)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_email TEXT := lower(trim(coalesce(p_email, '')));
BEGIN
  IF v_email <> 'adebowale@portfolio.com' OR NOT EXISTS (
    SELECT 1
    FROM public.admin_users
    WHERE email = v_email
      AND auth_user_id = auth.uid()
  ) THEN
    RETURN jsonb_build_object('reset', false);
  END IF;

  DELETE FROM public.admin_login_attempts
  WHERE email = v_email;

  RETURN jsonb_build_object('reset', true);
END;
$$;

REVOKE ALL ON TABLE public.admin_login_attempts FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.check_admin_login_attempt(text) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.reset_admin_login_attempt(text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.check_admin_login_attempt(text) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.reset_admin_login_attempt(text) TO authenticated;
