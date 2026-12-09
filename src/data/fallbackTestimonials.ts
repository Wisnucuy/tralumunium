import type { Testimonial } from '../types';

/**
 * Daftar fallback ulasan dalam kondisi bersih (tanpa data dummy) untuk siap publish.
 * Ulasan pelanggan asli akan dimuat langsung dari tabel public.testimonials di Supabase.
 */
export const fallbackTestimonials: Testimonial[] = [];
