import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { fallbackTestimonials } from '../data/fallbackTestimonials';
import type { Testimonial } from '../types';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim() ?? '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim() ?? '';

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

const LEGACY_FALLBACK_STORAGE_KEY = 'tr_alumunium_fallback_testimonials_v1';
const LOCAL_FALLBACK_STORAGE_KEY = 'tr_alumunium_fallback_testimonials_v2';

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

/**
 * Mengambil ulasan dari Supabase. Jika kredensial .env belum diisi, memakai data
 * lokal tanpa galat; jika koneksi Supabase gagal, mengembalikan errorMessage untuk UI.
 */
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

/**
 * Mengirim ulasan baru ke tabel public.testimonials tanpa login.
 */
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
