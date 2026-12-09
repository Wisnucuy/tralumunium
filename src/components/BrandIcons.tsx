import { useState } from 'react';
import { Star } from 'lucide-react';
import logoFallbackImg from '../assets/logo-tr-alumunium.svg';
import { resolveBrandLogo } from '../lib/productImages';

const FALLBACK_LOGO = resolveBrandLogo(logoFallbackImg);
const BRAND_LOGO_PATH = '/images/logo-tr.png';

interface BrandLogoProps {
  className?: string;
}

/**
 * Menampilkan logo resmi TR Alumunium dari /images/logo-tr.png dengan pemangkasan
 * margin putih berlebih (object-cover) agar grafis & tulisan logo terlihat besar dan jelas.
 */
export function BrandLogo({ className = '' }: BrandLogoProps) {
  const [useFallback, setUseFallback] = useState(false);

  return (
    <span className={`inline-flex items-center justify-center overflow-hidden ${className}`}>
      <img
        src={useFallback ? FALLBACK_LOGO : BRAND_LOGO_PATH}
        alt="Logo TR Alumunium"
        onError={() => setUseFallback(true)}
        className={`w-full h-full ${
          useFallback ? 'object-contain p-1' : 'object-cover object-center'
        }`}
      />
    </span>
  );
}

interface IconProps {
  className?: string;
}

export function WhatsAppIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12.03 2C6.51 2 2.02 6.48 2.02 12c0 1.77.46 3.49 1.34 5.01L2 22l5.12-1.34A9.97 9.97 0 0 0 12.03 22C17.54 22 22.02 17.52 22.02 12S17.54 2 12.03 2Zm5.8 14.2c-.24.68-1.41 1.3-1.95 1.38-.51.08-1.15.11-1.86-.12-.43-.14-.99-.32-1.7-.63-2.99-1.29-4.94-4.32-5.09-4.52-.15-.2-1.22-1.62-1.22-3.09 0-1.47.77-2.19 1.04-2.49.27-.3.59-.37.79-.37.2 0 .39 0 .56.01.18.01.42-.07.66.5.24.59.83 2.03.9 2.18.07.15.12.33.02.53-.1.2-.15.33-.3.5-.15.18-.31.39-.45.53-.15.15-.3.31-.13.61.18.3.78 1.29 1.68 2.09 1.15 1.03 2.13 1.35 2.43 1.5.3.15.48.13.66-.08.18-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.34.07.12.07.7-.17 1.38Z" />
    </svg>
  );
}

export function FacebookIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M13.5 22v-8h2.7l.4-3.1h-3.1V8.9c0-.9.25-1.5 1.55-1.5H16.7V4.6c-.3 0-1.3-.13-2.47-.13-2.44 0-4.12 1.49-4.12 4.22v2.21H7.4V14h2.71v8h3.39Z" />
    </svg>
  );
}

export function InstagramIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect width="18" height="18" x="3" y="3" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

interface StarRatingDisplayProps {
  rating: number;
  size?: 'sm' | 'md';
}

export function StarRatingDisplay({ rating, size = 'sm' }: StarRatingDisplayProps) {
  const iconClass = size === 'sm' ? 'w-4 h-4' : 'w-5 h-5';
  const rounded = Math.round(rating);

  return (
    <div
      className="inline-flex items-center gap-0.5"
      aria-label={`Rating ${rating.toFixed(1)} dari 5 bintang`}
    >
      {[1, 2, 3, 4, 5].map((starIndex) => {
        const isFilled = starIndex <= rounded;
        return (
          <Star
            key={starIndex}
            className={`${iconClass} ${
              isFilled ? 'fill-brand-gold text-brand-gold' : 'fill-slate-200 text-slate-300'
            }`}
          />
        );
      })}
    </div>
  );
}
