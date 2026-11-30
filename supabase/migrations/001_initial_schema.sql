-- =============================================================================
-- ADEBOWALE ADEYINKA — PERSONAL DEVELOPER PORTFOLIO
-- Migration 001: Core Relational Schema, Indexes, RLS Policies & Storage Buckets
-- =============================================================================

-- Enable extensions
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- -----------------------------------------------------------------------------
-- 1. ADMIN AUTHORIZATION ALLOWLIST
-- Restricts all write/admin operations strictly to explicitly authorized emails.
-- Visitors can NEVER register themselves into this table.
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.admin_users (
  email TEXT PRIMARY KEY CHECK (email = lower(trim(email))),
  role_label TEXT NOT NULL DEFAULT 'owner',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;

-- Pre-authorize Adebowale Adeyinka's email
INSERT INTO public.admin_users (email, role_label)
VALUES ('adeyinkaadebowale19@gmail.com', 'owner')
ON CONFLICT (email) DO NOTHING;

-- Helper function: checks if the current Supabase Auth JWT belongs to an authorized admin
CREATE OR REPLACE FUNCTION public.is_authorized_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.admin_users
    WHERE email = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;

-- Only an already-authorized admin can read admin_users; nobody via client API can insert/delete
CREATE POLICY "Admins can view admin_users"
  ON public.admin_users
  FOR SELECT
  TO authenticated
  USING (public.is_authorized_admin());

-- -----------------------------------------------------------------------------
-- 2. SITE CONTENT (Editable copy, profile metadata, replaceable CV URL, etc.)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.site_content (
  key TEXT PRIMARY KEY,
  section TEXT NOT NULL,
  value JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_site_content_section ON public.site_content(section);

ALTER TABLE public.site_content ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can read site_content"
  ON public.site_content
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Authorized admin can manage site_content"
  ON public.site_content
  FOR ALL
  TO authenticated
  USING (public.is_authorized_admin())
  WITH CHECK (public.is_authorized_admin());

-- -----------------------------------------------------------------------------
-- 3. PROJECTS & PROJECT IMAGES (Normalized 1-to-Many Relational Structure)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE CHECK (slug ~ '^[a-z0-9-]+$'),
  code_number TEXT NOT NULL DEFAULT '01',
  title TEXT NOT NULL,
  classification TEXT NOT NULL,
  project_type TEXT NOT NULL,
  institution_or_client TEXT,
  short_description TEXT NOT NULL,
  editorial_tagline TEXT NOT NULL,
  problem_solved TEXT NOT NULL,
  role_title TEXT NOT NULL,
  contributions TEXT[] NOT NULL DEFAULT '{}',
  technologies TEXT[] NOT NULL DEFAULT '{}',
  features JSONB NOT NULL DEFAULT '[]'::jsonb,
  technical_details TEXT[] NOT NULL DEFAULT '{}',
  live_url TEXT,
  github_url TEXT,
  status TEXT NOT NULL DEFAULT 'Live & Deployed',
  card_theme TEXT NOT NULL DEFAULT 'cream' CHECK (card_theme IN ('cream', 'sage', 'cobalt', 'sand')),
  cover_image_url TEXT,
  is_placeholder_visual BOOLEAN NOT NULL DEFAULT false,
  placeholder_note TEXT,
  featured BOOLEAN NOT NULL DEFAULT true,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_projects_sort_order ON public.projects(sort_order ASC);
CREATE INDEX IF NOT EXISTS idx_projects_featured ON public.projects(featured);

ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can read projects"
  ON public.projects
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Authorized admin can insert projects"
  ON public.projects
  FOR INSERT
  TO authenticated
  WITH CHECK (public.is_authorized_admin());

CREATE POLICY "Authorized admin can update projects"
  ON public.projects
  FOR UPDATE
  TO authenticated
  USING (public.is_authorized_admin())
  WITH CHECK (public.is_authorized_admin());

CREATE POLICY "Authorized admin can delete projects"
  ON public.projects
  FOR DELETE
  TO authenticated
  USING (public.is_authorized_admin());

CREATE TABLE IF NOT EXISTS public.project_images (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  storage_path TEXT,
  caption TEXT NOT NULL DEFAULT '',
  alt_text TEXT NOT NULL DEFAULT '',
  is_primary BOOLEAN NOT NULL DEFAULT false,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_project_images_project_id ON public.project_images(project_id, sort_order ASC);

ALTER TABLE public.project_images ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can read project_images"
  ON public.project_images
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Authorized admin can manage project_images"
  ON public.project_images
  FOR ALL
  TO authenticated
  USING (public.is_authorized_admin())
  WITH CHECK (public.is_authorized_admin());

-- -----------------------------------------------------------------------------
-- 4. TECHNICAL SKILLS
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.skills (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  category TEXT NOT NULL CHECK (category IN (
    'Programming Languages',
    'Frameworks & Libraries',
    'Databases & Backend',
    'Other Technical Skills',
    'Areas of Strength',
    'Development Tools'
  )),
  name TEXT NOT NULL,
  level_label TEXT, -- Honest qualitative level only (e.g. 'Intermediate', 'Advanced', or NULL). Never fabricated scores.
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_skills_category_order ON public.skills(category, sort_order ASC);

ALTER TABLE public.skills ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can read skills"
  ON public.skills
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Authorized admin can manage skills"
  ON public.skills
  FOR ALL
  TO authenticated
  USING (public.is_authorized_admin())
  WITH CHECK (public.is_authorized_admin());

-- -----------------------------------------------------------------------------
-- 5. SERVICES (Core Software Development vs Additional Digital Services)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.services (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  service_group TEXT NOT NULL CHECK (service_group IN ('software_development', 'digital_marketing')),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  deliverables TEXT[] NOT NULL DEFAULT '{}',
  quotation_note TEXT NOT NULL DEFAULT 'Custom quotation based on project scope and requirements',
  is_active BOOLEAN NOT NULL DEFAULT true,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_services_group_order ON public.services(service_group, sort_order ASC);

ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can read active services"
  ON public.services
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Authorized admin can manage services"
  ON public.services
  FOR ALL
  TO authenticated
  USING (public.is_authorized_admin())
  WITH CHECK (public.is_authorized_admin());

-- -----------------------------------------------------------------------------
-- 6. PROFESSIONAL EXPERIENCE
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.experiences (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company TEXT NOT NULL,
  position TEXT NOT NULL,
  period_label TEXT NOT NULL,
  track_note TEXT,
  responsibilities TEXT[] NOT NULL DEFAULT '{}',
  is_primary_software_role BOOLEAN NOT NULL DEFAULT true,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_experiences_order ON public.experiences(sort_order ASC);

ALTER TABLE public.experiences ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can read experiences"
  ON public.experiences
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Authorized admin can manage experiences"
  ON public.experiences
  FOR ALL
  TO authenticated
  USING (public.is_authorized_admin())
  WITH CHECK (public.is_authorized_admin());

-- -----------------------------------------------------------------------------
-- 7. EDUCATION & QUALIFICATIONS
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.education (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  institution TEXT NOT NULL,
  short_name TEXT,
  qualification TEXT NOT NULL,
  completion_year TEXT NOT NULL,
  grade TEXT,
  cgpa TEXT,
  notes TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.education ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can read education"
  ON public.education
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Authorized admin can manage education"
  ON public.education
  FOR ALL
  TO authenticated
  USING (public.is_authorized_admin())
  WITH CHECK (public.is_authorized_admin());

-- -----------------------------------------------------------------------------
-- 8. PRIVACY-FIRST ANALYTICS EVENTS
-- Note: Contact form submissions are intentionally NOT stored in any table.
-- Only anonymous page-view metrics are stored here.
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.analytics_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  page_path TEXT NOT NULL CHECK (char_length(page_path) <= 200),
  section_id TEXT CHECK (section_id IS NULL OR char_length(section_id) <= 80),
  visitor_session_hash TEXT NOT NULL CHECK (char_length(visitor_session_hash) <= 80),
  referrer_host TEXT CHECK (referrer_host IS NULL OR char_length(referrer_host) <= 160),
  device_category TEXT NOT NULL DEFAULT 'desktop' CHECK (device_category IN ('desktop', 'tablet', 'mobile')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_analytics_created_at ON public.analytics_events(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_analytics_page_path ON public.analytics_events(page_path);

ALTER TABLE public.analytics_events ENABLE ROW LEVEL SECURITY;

-- Public visitors can insert anonymous pageviews, NEVER select/read them
CREATE POLICY "Public can record anonymous page view"
  ON public.analytics_events
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    char_length(page_path) > 0
    AND char_length(visitor_session_hash) >= 8
  );

-- Strictly authorized admin can read analytics
CREATE POLICY "Authorized admin can read analytics"
  ON public.analytics_events
  FOR SELECT
  TO authenticated
  USING (public.is_authorized_admin());

CREATE POLICY "Authorized admin can delete old analytics"
  ON public.analytics_events
  FOR DELETE
  TO authenticated
  USING (public.is_authorized_admin());

-- -----------------------------------------------------------------------------
-- 9. FUTURE-READY TESTIMONIALS TABLE (Disabled in UI initially per Section 18)
-- Allows introducing verified client testimonials later without schema rebuilds.
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.testimonials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  client_name TEXT NOT NULL,
  client_role_or_company TEXT,
  quote TEXT NOT NULL,
  project_id UUID REFERENCES public.projects(id) ON DELETE SET NULL,
  is_published BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can read published testimonials"
  ON public.testimonials
  FOR SELECT
  TO anon, authenticated
  USING (is_published = true);

CREATE POLICY "Authorized admin can manage testimonials"
  ON public.testimonials
  FOR ALL
  TO authenticated
  USING (public.is_authorized_admin())
  WITH CHECK (public.is_authorized_admin());

-- -----------------------------------------------------------------------------
-- 10. UPDATED_AT TRIGGER
-- -----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.touch_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_projects_updated_at ON public.projects;
CREATE TRIGGER trg_projects_updated_at
  BEFORE UPDATE ON public.projects
  FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();

DROP TRIGGER IF EXISTS trg_site_content_updated_at ON public.site_content;
CREATE TRIGGER trg_site_content_updated_at
  BEFORE UPDATE ON public.site_content
  FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();

-- -----------------------------------------------------------------------------
-- 11. SUPABASE STORAGE BUCKET & SECURE UPLOAD POLICIES
-- Bucket: 'portfolio-assets' (project screenshots, portrait updates, CV PDF)
-- -----------------------------------------------------------------------------
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'portfolio-assets',
  'portfolio-assets',
  true,
  5242880, -- 5 MB max file size
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml', 'application/pdf']
)
ON CONFLICT (id) DO UPDATE SET
  public = EXCLUDED.public,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

CREATE POLICY "Public read access for portfolio-assets"
  ON storage.objects
  FOR SELECT
  TO anon, authenticated
  USING (bucket_id = 'portfolio-assets');

CREATE POLICY "Authorized admin upload to portfolio-assets"
  ON storage.objects
  FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'portfolio-assets'
    AND public.is_authorized_admin()
  );

CREATE POLICY "Authorized admin update portfolio-assets"
  ON storage.objects
  FOR UPDATE
  TO authenticated
  USING (
    bucket_id = 'portfolio-assets'
    AND public.is_authorized_admin()
  )
  WITH CHECK (
    bucket_id = 'portfolio-assets'
    AND public.is_authorized_admin()
  );

CREATE POLICY "Authorized admin delete portfolio-assets"
  ON storage.objects
  FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'portfolio-assets'
    AND public.is_authorized_admin()
  );
