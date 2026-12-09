-- =============================================================================
-- Skema Database & Row-Level Security (RLS) Testimoni TR Alumunium
-- Jalankan seluruh script ini di SQL Editor pada dashboard Supabase Anda.
-- =============================================================================

CREATE TABLE IF NOT EXISTS public.testimonials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name TEXT NOT NULL CHECK (char_length(trim(customer_name)) BETWEEN 2 AND 60),
  product_purchased TEXT CHECK (product_purchased IS NULL OR char_length(product_purchased) <= 60),
  rating SMALLINT NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment TEXT NOT NULL CHECK (char_length(trim(comment)) BETWEEN 10 AND 500),
  is_approved BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_testimonials_approved_created
  ON public.testimonials (is_approved, created_at DESC);

ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can read approved testimonials" ON public.testimonials;
CREATE POLICY "Public can read approved testimonials"
  ON public.testimonials FOR SELECT TO anon
  USING (is_approved = TRUE);

DROP POLICY IF EXISTS "Public can submit valid testimonials" ON public.testimonials;
CREATE POLICY "Public can submit valid testimonials"
  ON public.testimonials FOR INSERT TO anon
  WITH CHECK (
    char_length(trim(customer_name)) BETWEEN 2 AND 60
    AND char_length(trim(comment)) BETWEEN 10 AND 500
    AND rating BETWEEN 1 AND 5
    AND is_approved = TRUE
  );
