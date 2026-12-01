-- Add optional certificate PDF links to education and qualification records.
ALTER TABLE public.education
  ADD COLUMN IF NOT EXISTS certificate_url TEXT;

INSERT INTO public.education (
  institution,
  short_name,
  qualification,
  completion_year,
  grade,
  cgpa,
  notes,
  certificate_url,
  sort_order
)
SELECT
  'Professional Certification',
  'CERTIFICATION',
  'Strategic Planning in the AI Age',
  '2026',
  NULL,
  NULL,
  'Professional certificate covering strategic planning principles in the context of artificial intelligence.',
  '/cv/Strategic-Planning-in-the-AI-Age.pdf',
  2
WHERE NOT EXISTS (
  SELECT 1
  FROM public.education
  WHERE qualification = 'Strategic Planning in the AI Age'
);
