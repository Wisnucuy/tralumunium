import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { CustomOrderBanner } from './components/CustomOrderBanner';
import { FaqAccordion } from './components/FaqAccordion';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { HowToOrder } from './components/HowToOrder';
import { Navbar } from './components/Navbar';
import { ProductCatalog } from './components/ProductCatalog';
import { ProductModal } from './components/ProductModal';
import { TestimonialSection } from './components/TestimonialSection';
import { ValueProposition } from './components/ValueProposition';
import { fetchTestimonials } from './lib/supabase';
import type { Product, Testimonial } from './types';

export function App() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [isLoadingTestimonials, setIsLoadingTestimonials] = useState(true);
  const [testimonialError, setTestimonialError] = useState<string | null>(null);
  const isMountedRef = useRef(true);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  const loadTestimonials = useCallback(async () => {
    setIsLoadingTestimonials(true);
    setTestimonialError(null);
    const result = await fetchTestimonials();
    if (!isMountedRef.current) return;
    setTestimonials(result.items);
    setTestimonialError(result.errorMessage);
    setIsLoadingTestimonials(false);
  }, []);

  useEffect(() => {
    void loadTestimonials();
  }, [loadTestimonials]);

  const handleTestimonialCreated = useCallback((newTestimonial: Testimonial) => {
    setTestimonialError(null);
    setTestimonials((prev) => [newTestimonial, ...prev]);
  }, []);

  const { averageRating, totalReviews } = useMemo(() => {
    if (testimonials.length === 0) {
      return { averageRating: 5.0, totalReviews: 0 };
    }
    const sum = testimonials.reduce((acc, item) => acc + item.rating, 0);
    return {
      averageRating: Number((sum / testimonials.length).toFixed(1)),
      totalReviews: testimonials.length,
    };
  }, [testimonials]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-brand-ink">
      <a href="#main-content" className="skip-link">
        Lewati ke konten utama
      </a>

      <Navbar />

      <main id="main-content" tabIndex={-1} className="flex-1">
        <Hero
          averageRating={averageRating}
          totalReviews={totalReviews}
          isRatingLoading={isLoadingTestimonials}
        />
        <ValueProposition />
        <ProductCatalog onSelectProduct={setSelectedProduct} />
        <CustomOrderBanner />
        <AboutSection />
        <HowToOrder />
        <FaqAccordion />
        <TestimonialSection
          testimonials={testimonials}
          averageRating={averageRating}
          totalReviews={totalReviews}
          isLoading={isLoadingTestimonials}
          errorMessage={testimonialError}
          onRetry={loadTestimonials}
          onTestimonialCreated={handleTestimonialCreated}
        />
      </main>

      <Footer />
      <FloatingWhatsApp />

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}

export default App;
