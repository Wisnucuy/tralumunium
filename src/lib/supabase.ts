import { createClient, type Session, type SupabaseClient } from '@supabase/supabase-js';
import { faqItems as defaultFaqItems } from '../data/faq';
import { fallbackTestimonials } from '../data/fallbackTestimonials';
import { products as defaultProducts } from '../data/products';
import { siteConfig as defaultSiteConfig } from '../data/siteConfig';
import type {
  AdminFaqRecord,
  AdminProductRecord,
  AdminTestimonialRecord,
  FaqItem,
  Product,
  ProductCategory,
  ProductGalleryImage,
  SiteConfig,
  Testimonial,
} from '../types';

const supabaseUrl = (
  import.meta.env.VITE_SUPABASE_URL ||
  import.meta.env.NEXT_PUBLIC_SUPABASE_URL ||
  ''
).trim();

const supabaseAnonKey = (
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  import.meta.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  import.meta.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  ''
).trim();

const isPlaceholderValue = (value: string): boolean =>
  !value ||
  value.includes('your-project-id') ||
  value.includes('your-supabase-anon-key');

export const isSupabaseConfigured: boolean =
  !isPlaceholderValue(supabaseUrl) && !isPlaceholderValue(supabaseAnonKey);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

export interface FetchTestimonialsResult {
  items: Testimonial[];
  usingFallback: boolean;
  errorMessage: string | null;
}

export interface SubmitTestimonialPayload {
  customer_name: string;
  product_purchased: string | null;
  rating: number;
  comment: string;
}

export interface SubmitTestimonialResult {
  item: Testimonial;
  persistedToSupabase: boolean;
}

export interface AdminDatabaseStatus {
  schemaReady: boolean;
  hasProducts: boolean;
  hasFaqs: boolean;
  hasSiteSettings: boolean;
  missingTablesMessage: string | null;
}

const VALID_CATEGORIES = new Set<ProductCategory>([
  'Lemari Pakaian',
  'Lemari Hias',
  'Rak Alumunium',
  'Meja Dapur',
  'Lemari Set Dapur',
]);

const LEGACY_FALLBACK_STORAGE_KEY = 'tr_alumunium_fallback_testimonials_v1';
const LOCAL_FALLBACK_STORAGE_KEY = 'tr_alumunium_fallback_testimonials_v2';

function isMissingTableError(error: { code?: string; message?: string } | null): boolean {
  if (!error) return false;
  const code = error.code ?? '';
  const msg = (error.message ?? '').toLowerCase();
  return (
    code === '42P01' ||
    code === 'PGRST205' ||
    msg.includes('could not find the table') ||
    msg.includes('does not exist')
  );
}

function clearLegacyLocalFallback(): void {
  try {
    window.localStorage.removeItem(LEGACY_FALLBACK_STORAGE_KEY);
  } catch {
    // Abaikan jika browser membatasi localStorage
  }
}

function readLocalFallbackAdditions(): Testimonial[] {
  clearLegacyLocalFallback();
  try {
    const raw = window.localStorage.getItem(LOCAL_FALLBACK_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? (parsed as Testimonial[]) : [];
  } catch {
    return [];
  }
}

function saveLocalFallbackAddition(item: Testimonial): void {
  try {
    const existing = readLocalFallbackAdditions();
    window.localStorage.setItem(
      LOCAL_FALLBACK_STORAGE_KEY,
      JSON.stringify([item, ...existing].slice(0, 20)),
    );
  } catch {
    // Abaikan jika browser membatasi localStorage
  }
}

function getMergedFallbackTestimonials(): Testimonial[] {
  const additions = readLocalFallbackAdditions();
  return [...additions, ...fallbackTestimonials].sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
  );
}

function toStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is string => typeof item === 'string' && item.trim().length > 0);
}

const DEFAULT_PRODUCT_IMAGE_BY_ID = new Map(
  defaultProducts.map((item) => [item.id, item.imageUrl]),
);

function resolveProductImageUrl(productId: string, rawUrl: string): string {
  const trimmed = rawUrl.trim();
  const isEphemeralBundledPath =
    trimmed.startsWith('/src/assets/') ||
    trimmed.startsWith('/assets/') ||
    trimmed.startsWith('data:image/svg+xml');
  if (!trimmed || isEphemeralBundledPath) {
    return DEFAULT_PRODUCT_IMAGE_BY_ID.get(productId) ?? trimmed;
  }
  return trimmed;
}

function toGalleryImages(value: unknown, productId: string): ProductGalleryImage[] | undefined {
  if (!Array.isArray(value)) return undefined;
  const valid = value
    .filter(
      (item): item is ProductGalleryImage =>
        typeof item === 'object' &&
        item !== null &&
        typeof (item as ProductGalleryImage).label === 'string' &&
        typeof (item as ProductGalleryImage).url === 'string' &&
        (item as ProductGalleryImage).url.trim().length > 0,
    )
    .map((item) => ({
      label: item.label,
      url:
        item.label === 'Tampak Depan'
          ? resolveProductImageUrl(productId, item.url)
          : item.url.trim(),
    }));
  return valid.length > 0 ? valid : undefined;
}

function mapRowToAdminProduct(row: Record<string, unknown>): AdminProductRecord {
  const rawCategory = String(row.category ?? 'Lemari Pakaian');
  const category: ProductCategory = VALID_CATEGORIES.has(rawCategory as ProductCategory)
    ? (rawCategory as ProductCategory)
    : 'Lemari Pakaian';
  const id = String(row.id ?? '');

  return {
    id,
    name: String(row.name ?? ''),
    category,
    dimensions: String(row.dimensions ?? ''),
    shortDescription: String(row.short_description ?? ''),
    features: toStringArray(row.features),
    imageUrl: resolveProductImageUrl(id, String(row.image_url ?? '')),
    galleryImages: toGalleryImages(row.gallery_images, id),
    isFeatured: Boolean(row.is_featured),
    isActive: row.is_active !== false,
    sortOrder: typeof row.sort_order === 'number' ? row.sort_order : 100,
    updatedAt: typeof row.updated_at === 'string' ? row.updated_at : undefined,
  };
}

function mapRowToSiteConfig(row: Record<string, unknown>): SiteConfig {
  const hours = toStringArray(row.operating_hours);
  return {
    brandName: String(row.brand_name || defaultSiteConfig.brandName),
    brandNavbarTitle: String(row.brand_navbar_title || defaultSiteConfig.brandNavbarTitle),
    tagline: String(row.tagline || defaultSiteConfig.tagline),
    whatsappNumber: String(row.whatsapp_number || defaultSiteConfig.whatsappNumber),
    whatsappDisplay: String(row.whatsapp_display || defaultSiteConfig.whatsappDisplay),
    facebookHandle: String(row.facebook_handle || defaultSiteConfig.facebookHandle),
    facebookUrl: String(row.facebook_url || defaultSiteConfig.facebookUrl),
    instagramHandle: String(row.instagram_handle || defaultSiteConfig.instagramHandle),
    instagramUrl: String(row.instagram_url || defaultSiteConfig.instagramUrl),
    address: String(row.address || defaultSiteConfig.address),
    googleMapsUrl: String(row.google_maps_url || defaultSiteConfig.googleMapsUrl),
    serviceAreaNote: String(row.service_area_note || defaultSiteConfig.serviceAreaNote),
    operatingHours: hours.length > 0 ? hours : defaultSiteConfig.operatingHours,
    copyrightYear: defaultSiteConfig.copyrightYear,
  };
}

export async function fetchTestimonials(): Promise<FetchTestimonialsResult> {
  clearLegacyLocalFallback();

  if (!supabase) {
    return {
      items: getMergedFallbackTestimonials(),
      usingFallback: true,
      errorMessage: null,
    };
  }

  try {
    const { data, error } = await supabase
      .from('testimonials')
      .select('id, customer_name, product_purchased, rating, comment, created_at')
      .eq('is_approved', true)
      .order('created_at', { ascending: false });

    if (error) {
      throw error;
    }

    return {
      items: (data ?? []) as Testimonial[],
      usingFallback: false,
      errorMessage: null,
    };
  } catch (err) {
    console.warn('Gagal memuat testimoni dari Supabase:', err);
    return {
      items: [],
      usingFallback: false,
      errorMessage: 'Ulasan belum dapat dimuat dari server. Periksa koneksi lalu coba muat ulang.',
    };
  }
}

export async function submitTestimonial(
  payload: SubmitTestimonialPayload,
): Promise<SubmitTestimonialResult> {
  const cleanName = payload.customer_name.trim();
  const cleanComment = payload.comment.trim();
  const cleanProduct = payload.product_purchased?.trim()
    ? payload.product_purchased.trim().slice(0, 60)
    : null;

  if (!supabase) {
    const localItem: Testimonial = {
      id: `local-${Date.now()}`,
      customer_name: cleanName,
      product_purchased: cleanProduct,
      rating: payload.rating,
      comment: cleanComment,
      created_at: new Date().toISOString(),
    };
    saveLocalFallbackAddition(localItem);
    return {
      item: localItem,
      persistedToSupabase: false,
    };
  }

  const { data, error } = await supabase
    .from('testimonials')
    .insert([
      {
        customer_name: cleanName,
        product_purchased: cleanProduct,
        rating: payload.rating,
        comment: cleanComment,
        is_approved: true,
      },
    ])
    .select('id, customer_name, product_purchased, rating, comment, created_at')
    .single();

  if (error || !data) {
    throw new Error(error?.message ?? 'Gagal menyimpan ulasan ke database.');
  }

  return {
    item: data as Testimonial,
    persistedToSupabase: true,
  };
}

export async function fetchPublicProducts(): Promise<Product[] | null> {
  if (!supabase) return null;
  try {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('is_active', true)
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: true });

    if (error || !data) return null;
    return data.map((row) => mapRowToAdminProduct(row as Record<string, unknown>));
  } catch {
    return null;
  }
}

export async function fetchPublicFaqs(): Promise<FaqItem[] | null> {
  if (!supabase) return null;
  try {
    const { data, error } = await supabase
      .from('faqs')
      .select('id, question, answer, sort_order, is_active')
      .eq('is_active', true)
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: true });

    if (error || !data) return null;
    return data.map((row) => ({
      id: String(row.id),
      question: String(row.question),
      answer: String(row.answer),
    }));
  } catch {
    return null;
  }
}

export async function fetchPublicSiteSettings(): Promise<SiteConfig | null> {
  if (!supabase) return null;
  try {
    const { data, error } = await supabase
      .from('site_settings')
      .select('*')
      .eq('id', 'main')
      .maybeSingle();

    if (error || !data) return null;
    return mapRowToSiteConfig(data as Record<string, unknown>);
  } catch {
    return null;
  }
}

export async function getAdminSession(): Promise<Session | null> {
  if (!supabase) return null;
  const { data, error } = await supabase.auth.getSession();
  if (error) return null;
  return data.session;
}

export function subscribeAdminAuth(callback: (session: Session | null) => void): () => void {
  if (!supabase) return () => {};
  const {
    data: { subscription },
  } = supabase.auth.onAuthStateChange((_event, session) => {
    callback(session);
  });
  return () => subscription.unsubscribe();
}

export async function signInAdmin(email: string, password: string): Promise<Session> {
  if (!supabase) {
    throw new Error('Koneksi Supabase belum dikonfigurasi pada website ini.');
  }

  const { data, error } = await supabase.auth.signInWithPassword({
    email: email.trim(),
    password,
  });

  if (error || !data.session) {
    const msg = (error?.message ?? '').toLowerCase();
    if (msg.includes('invalid login credentials')) {
      throw new Error('Email atau kata sandi belum cocok. Periksa kembali ketikan Anda.');
    }
    if (msg.includes('email not confirmed')) {
      throw new Error('Akun email admin belum aktif. Aktifkan di menu Authentication Supabase.');
    }
    throw new Error(error?.message ?? 'Gagal masuk ke panel admin.');
  }

  return data.session;
}

export async function signOutAdmin(): Promise<void> {
  if (!supabase) return;
  await supabase.auth.signOut();
}

export async function checkAdminDatabaseStatus(): Promise<AdminDatabaseStatus> {
  if (!supabase) {
    return {
      schemaReady: false,
      hasProducts: false,
      hasFaqs: false,
      hasSiteSettings: false,
      missingTablesMessage: 'Koneksi Supabase (.env) belum diisi.',
    };
  }

  const [productsRes, faqsRes, settingsRes] = await Promise.all([
    supabase.from('products').select('id', { count: 'exact', head: true }),
    supabase.from('faqs').select('id', { count: 'exact', head: true }),
    supabase.from('site_settings').select('id', { count: 'exact', head: true }),
  ]);

  if (
    isMissingTableError(productsRes.error) ||
    isMissingTableError(faqsRes.error) ||
    isMissingTableError(settingsRes.error)
  ) {
    return {
      schemaReady: false,
      hasProducts: false,
      hasFaqs: false,
      hasSiteSettings: false,
      missingTablesMessage:
        'Tabel pengelolaan website (products, faqs, site_settings) belum tersedia di Supabase.',
    };
  }

  return {
    schemaReady: true,
    hasProducts: (productsRes.count ?? 0) > 0,
    hasFaqs: (faqsRes.count ?? 0) > 0,
    hasSiteSettings: (settingsRes.count ?? 0) > 0,
    missingTablesMessage: null,
  };
}

export async function seedInitialDataToDatabase(
  status?: AdminDatabaseStatus,
): Promise<void> {
  if (!supabase) {
    throw new Error('Supabase belum terhubung.');
  }

  const shouldSeedProducts = !status || !status.hasProducts;
  const shouldSeedFaqs = !status || !status.hasFaqs;
  const shouldSeedSettings = !status || !status.hasSiteSettings;

  const tasks: PromiseLike<void>[] = [];

  if (shouldSeedProducts) {
    const productRows = defaultProducts.map((item, idx) => ({
      id: item.id,
      name: item.name,
      category: item.category,
      dimensions: item.dimensions,
      short_description: item.shortDescription,
      features: item.features,
      image_url: item.imageUrl,
      gallery_images: item.galleryImages ?? [],
      is_featured: Boolean(item.isFeatured),
      is_active: true,
      sort_order: (idx + 1) * 10,
    }));

    tasks.push(
      supabase
        .from('products')
        .upsert(productRows, { onConflict: 'id' })
        .then(({ error }) => {
          if (error) throw new Error(`Gagal mengisi data produk: ${error.message}`);
        }),
    );
  }

  if (shouldSeedFaqs) {
    const faqRows = defaultFaqItems.map((item, idx) => ({
      id: item.id,
      question: item.question,
      answer: item.answer,
      sort_order: (idx + 1) * 10,
      is_active: true,
    }));

    tasks.push(
      supabase
        .from('faqs')
        .upsert(faqRows, { onConflict: 'id' })
        .then(({ error }) => {
          if (error) throw new Error(`Gagal mengisi data FAQ: ${error.message}`);
        }),
    );
  }

  if (shouldSeedSettings) {
    const settingsRow = {
      id: 'main',
      brand_name: defaultSiteConfig.brandName,
      brand_navbar_title: defaultSiteConfig.brandNavbarTitle,
      tagline: defaultSiteConfig.tagline,
      whatsapp_number: defaultSiteConfig.whatsappNumber,
      whatsapp_display: defaultSiteConfig.whatsappDisplay,
      facebook_handle: defaultSiteConfig.facebookHandle,
      facebook_url: defaultSiteConfig.facebookUrl,
      instagram_handle: defaultSiteConfig.instagramHandle,
      instagram_url: defaultSiteConfig.instagramUrl,
      address: defaultSiteConfig.address,
      service_area_note: defaultSiteConfig.serviceAreaNote,
      operating_hours: [...defaultSiteConfig.operatingHours],
    };

    tasks.push(
      supabase
        .from('site_settings')
        .upsert(settingsRow, { onConflict: 'id' })
        .then(({ error }) => {
          if (error) throw new Error(`Gagal mengisi info usaha: ${error.message}`);
        }),
    );
  }

  await Promise.all(tasks);
}

export async function fetchAdminProducts(): Promise<AdminProductRecord[]> {
  if (!supabase) throw new Error('Supabase belum terhubung.');
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: true });

  if (error) {
    throw new Error(error.message);
  }
  return (data ?? []).map((row) => mapRowToAdminProduct(row as Record<string, unknown>));
}

export function buildSlugId(title: string): string {
  const base = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 48);
  return `${base || 'item'}-${Date.now().toString(36)}`;
}

export async function saveAdminProduct(product: AdminProductRecord): Promise<AdminProductRecord> {
  if (!supabase) throw new Error('Supabase belum terhubung.');

  const payload = {
    id: product.id.trim() || buildSlugId(product.name),
    name: product.name.trim(),
    category: product.category,
    dimensions: product.dimensions.trim(),
    short_description: product.shortDescription.trim(),
    features: product.features.map((f) => f.trim()).filter(Boolean),
    image_url: product.imageUrl.trim(),
    gallery_images: (product.galleryImages ?? []).filter((g) => g.url.trim().length > 0),
    is_featured: Boolean(product.isFeatured),
    is_active: Boolean(product.isActive),
    sort_order: Number.isFinite(product.sortOrder) ? product.sortOrder : 100,
    updated_at: new Date().toISOString(),
  };

  const { data, error } = await supabase
    .from('products')
    .upsert(payload, { onConflict: 'id' })
    .select('*')
    .single();

  if (error || !data) {
    throw new Error(error?.message ?? 'Gagal menyimpan produk.');
  }

  return mapRowToAdminProduct(data as Record<string, unknown>);
}

export async function setAdminProductVisibility(id: string, isActive: boolean): Promise<void> {
  if (!supabase) throw new Error('Supabase belum terhubung.');
  const { error } = await supabase
    .from('products')
    .update({ is_active: isActive, updated_at: new Date().toISOString() })
    .eq('id', id);

  if (error) {
    throw new Error(error.message);
  }
}

export async function deleteAdminProduct(id: string): Promise<void> {
  if (!supabase) throw new Error('Supabase belum terhubung.');
  const { error } = await supabase.from('products').delete().eq('id', id);
  if (error) {
    throw new Error(error.message);
  }
}

export async function fetchAdminTestimonials(): Promise<AdminTestimonialRecord[]> {
  if (!supabase) throw new Error('Supabase belum terhubung.');
  const { data, error } = await supabase
    .from('testimonials')
    .select('id, customer_name, product_purchased, rating, comment, is_approved, created_at')
    .order('created_at', { ascending: false });

  if (error) {
    throw new Error(error.message);
  }
  return (data ?? []) as AdminTestimonialRecord[];
}

export async function setAdminTestimonialApproval(id: string, isApproved: boolean): Promise<void> {
  if (!supabase) throw new Error('Supabase belum terhubung.');
  const { error } = await supabase
    .from('testimonials')
    .update({ is_approved: isApproved })
    .eq('id', id);

  if (error) {
    throw new Error(error.message);
  }
}

export async function deleteAdminTestimonial(id: string): Promise<void> {
  if (!supabase) throw new Error('Supabase belum terhubung.');
  const { error } = await supabase.from('testimonials').delete().eq('id', id);
  if (error) {
    throw new Error(error.message);
  }
}

export async function fetchAdminFaqs(): Promise<AdminFaqRecord[]> {
  if (!supabase) throw new Error('Supabase belum terhubung.');
  const { data, error } = await supabase
    .from('faqs')
    .select('*')
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: true });

  if (error) {
    throw new Error(error.message);
  }
  return (data ?? []).map((row) => ({
    id: String(row.id),
    question: String(row.question),
    answer: String(row.answer),
    isActive: row.is_active !== false,
    sortOrder: typeof row.sort_order === 'number' ? row.sort_order : 100,
  }));
}

export async function saveAdminFaq(faq: AdminFaqRecord): Promise<AdminFaqRecord> {
  if (!supabase) throw new Error('Supabase belum terhubung.');
  const payload = {
    id: faq.id.trim() || buildSlugId(faq.question),
    question: faq.question.trim(),
    answer: faq.answer.trim(),
    sort_order: Number.isFinite(faq.sortOrder) ? faq.sortOrder : 100,
    is_active: Boolean(faq.isActive),
    updated_at: new Date().toISOString(),
  };

  const { data, error } = await supabase
    .from('faqs')
    .upsert(payload, { onConflict: 'id' })
    .select('*')
    .single();

  if (error || !data) {
    throw new Error(error?.message ?? 'Gagal menyimpan pertanyaan FAQ.');
  }

  return {
    id: String(data.id),
    question: String(data.question),
    answer: String(data.answer),
    isActive: data.is_active !== false,
    sortOrder: typeof data.sort_order === 'number' ? data.sort_order : 100,
  };
}

export async function setAdminFaqVisibility(id: string, isActive: boolean): Promise<void> {
  if (!supabase) throw new Error('Supabase belum terhubung.');
  const { error } = await supabase
    .from('faqs')
    .update({ is_active: isActive, updated_at: new Date().toISOString() })
    .eq('id', id);

  if (error) {
    throw new Error(error.message);
  }
}

export async function deleteAdminFaq(id: string): Promise<void> {
  if (!supabase) throw new Error('Supabase belum terhubung.');
  const { error } = await supabase.from('faqs').delete().eq('id', id);
  if (error) {
    throw new Error(error.message);
  }
}

export async function fetchAdminSiteSettings(): Promise<SiteConfig | null> {
  return fetchPublicSiteSettings();
}

export async function saveAdminSiteSettings(config: SiteConfig): Promise<SiteConfig> {
  if (!supabase) throw new Error('Supabase belum terhubung.');

  const payload = {
    id: 'main',
    brand_name: config.brandName.trim(),
    brand_navbar_title: config.brandNavbarTitle.trim(),
    tagline: config.tagline.trim(),
    whatsapp_number: config.whatsappNumber.trim(),
    whatsapp_display: config.whatsappDisplay.trim(),
    facebook_handle: config.facebookHandle.trim(),
    facebook_url: config.facebookUrl.trim(),
    instagram_handle: config.instagramHandle.trim(),
    instagram_url: config.instagramUrl.trim(),
    address: config.address.trim(),
    service_area_note: config.serviceAreaNote.trim(),
    operating_hours: [...config.operatingHours].map((line) => line.trim()).filter(Boolean),
    updated_at: new Date().toISOString(),
  };

  const { data, error } = await supabase
    .from('site_settings')
    .upsert(payload, { onConflict: 'id' })
    .select('*')
    .single();

  if (error || !data) {
    throw new Error(error?.message ?? 'Gagal menyimpan pengaturan usaha.');
  }

  return mapRowToSiteConfig(data as Record<string, unknown>);
}
