-- Skema lengkap database, Row-Level Security (RLS), dan Storage bucket TR Alumunium.
-- Salin seluruh script ini lalu jalankan di SQL Editor dashboard Supabase.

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

DROP POLICY IF EXISTS "Admin can read all testimonials" ON public.testimonials;
CREATE POLICY "Admin can read all testimonials"
  ON public.testimonials FOR SELECT TO authenticated
  USING (TRUE);

DROP POLICY IF EXISTS "Admin can update testimonials" ON public.testimonials;
CREATE POLICY "Admin can update testimonials"
  ON public.testimonials FOR UPDATE TO authenticated
  USING (TRUE)
  WITH CHECK (TRUE);

DROP POLICY IF EXISTS "Admin can delete testimonials" ON public.testimonials;
CREATE POLICY "Admin can delete testimonials"
  ON public.testimonials FOR DELETE TO authenticated
  USING (TRUE);

CREATE TABLE IF NOT EXISTS public.products (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL CHECK (char_length(trim(name)) BETWEEN 2 AND 120),
  category TEXT NOT NULL CHECK (
    category IN (
      'Lemari Pakaian',
      'Lemari Hias',
      'Rak Alumunium',
      'Meja Dapur',
      'Lemari Set Dapur'
    )
  ),
  dimensions TEXT NOT NULL CHECK (char_length(trim(dimensions)) BETWEEN 2 AND 80),
  short_description TEXT NOT NULL CHECK (char_length(trim(short_description)) BETWEEN 5 AND 300),
  features JSONB NOT NULL DEFAULT '[]'::jsonb,
  image_url TEXT NOT NULL,
  gallery_images JSONB NOT NULL DEFAULT '[]'::jsonb,
  is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  sort_order INTEGER NOT NULL DEFAULT 100,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_products_sort_created
  ON public.products (sort_order ASC, created_at ASC);

ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can read active products" ON public.products;
CREATE POLICY "Public can read active products"
  ON public.products FOR SELECT TO anon
  USING (is_active = TRUE);

DROP POLICY IF EXISTS "Admin can read all products" ON public.products;
CREATE POLICY "Admin can read all products"
  ON public.products FOR SELECT TO authenticated
  USING (TRUE);

DROP POLICY IF EXISTS "Admin can insert products" ON public.products;
CREATE POLICY "Admin can insert products"
  ON public.products FOR INSERT TO authenticated
  WITH CHECK (TRUE);

DROP POLICY IF EXISTS "Admin can update products" ON public.products;
CREATE POLICY "Admin can update products"
  ON public.products FOR UPDATE TO authenticated
  USING (TRUE)
  WITH CHECK (TRUE);

DROP POLICY IF EXISTS "Admin can delete products" ON public.products;
CREATE POLICY "Admin can delete products"
  ON public.products FOR DELETE TO authenticated
  USING (TRUE);

CREATE TABLE IF NOT EXISTS public.faqs (
  id TEXT PRIMARY KEY,
  question TEXT NOT NULL CHECK (char_length(trim(question)) BETWEEN 5 AND 200),
  answer TEXT NOT NULL CHECK (char_length(trim(answer)) BETWEEN 5 AND 800),
  sort_order INTEGER NOT NULL DEFAULT 100,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_faqs_sort_created
  ON public.faqs (sort_order ASC, created_at ASC);

ALTER TABLE public.faqs ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can read active faqs" ON public.faqs;
CREATE POLICY "Public can read active faqs"
  ON public.faqs FOR SELECT TO anon
  USING (is_active = TRUE);

DROP POLICY IF EXISTS "Admin can read all faqs" ON public.faqs;
CREATE POLICY "Admin can read all faqs"
  ON public.faqs FOR SELECT TO authenticated
  USING (TRUE);

DROP POLICY IF EXISTS "Admin can insert faqs" ON public.faqs;
CREATE POLICY "Admin can insert faqs"
  ON public.faqs FOR INSERT TO authenticated
  WITH CHECK (TRUE);

DROP POLICY IF EXISTS "Admin can update faqs" ON public.faqs;
CREATE POLICY "Admin can update faqs"
  ON public.faqs FOR UPDATE TO authenticated
  USING (TRUE)
  WITH CHECK (TRUE);

DROP POLICY IF EXISTS "Admin can delete faqs" ON public.faqs;
CREATE POLICY "Admin can delete faqs"
  ON public.faqs FOR DELETE TO authenticated
  USING (TRUE);

CREATE TABLE IF NOT EXISTS public.site_settings (
  id TEXT PRIMARY KEY DEFAULT 'main' CHECK (id = 'main'),
  brand_name TEXT NOT NULL DEFAULT 'TR Alumunium',
  brand_navbar_title TEXT NOT NULL DEFAULT 'TR ALUMUNIUM',
  tagline TEXT NOT NULL DEFAULT 'Spesialis Lemari & Furnitur Alumunium',
  whatsapp_number TEXT NOT NULL,
  whatsapp_display TEXT NOT NULL,
  facebook_handle TEXT NOT NULL,
  facebook_url TEXT NOT NULL,
  instagram_handle TEXT NOT NULL,
  instagram_url TEXT NOT NULL,
  address TEXT NOT NULL,
  service_area_note TEXT NOT NULL,
  operating_hours JSONB NOT NULL DEFAULT '[]'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can read site settings" ON public.site_settings;
CREATE POLICY "Public can read site settings"
  ON public.site_settings FOR SELECT TO anon
  USING (TRUE);

DROP POLICY IF EXISTS "Admin can read site settings" ON public.site_settings;
CREATE POLICY "Admin can read site settings"
  ON public.site_settings FOR SELECT TO authenticated
  USING (TRUE);

DROP POLICY IF EXISTS "Admin can insert site settings" ON public.site_settings;
CREATE POLICY "Admin can insert site settings"
  ON public.site_settings FOR INSERT TO authenticated
  WITH CHECK (id = 'main');

DROP POLICY IF EXISTS "Admin can update site settings" ON public.site_settings;
CREATE POLICY "Admin can update site settings"
  ON public.site_settings FOR UPDATE TO authenticated
  USING (TRUE)
  WITH CHECK (id = 'main');

INSERT INTO storage.buckets (id, name, public)
VALUES ('product-images', 'product-images', TRUE)
ON CONFLICT (id) DO UPDATE SET public = TRUE;

DROP POLICY IF EXISTS "Public can view product images" ON storage.objects;
CREATE POLICY "Public can view product images"
  ON storage.objects FOR SELECT TO public
  USING (bucket_id = 'product-images');

DROP POLICY IF EXISTS "Admin can upload product images" ON storage.objects;
CREATE POLICY "Admin can upload product images"
  ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'product-images');

DROP POLICY IF EXISTS "Admin can update product images" ON storage.objects;
CREATE POLICY "Admin can update product images"
  ON storage.objects FOR UPDATE TO authenticated
  USING (bucket_id = 'product-images')
  WITH CHECK (bucket_id = 'product-images');

DROP POLICY IF EXISTS "Admin can delete product images" ON storage.objects;
CREATE POLICY "Admin can delete product images"
  ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id = 'product-images');
