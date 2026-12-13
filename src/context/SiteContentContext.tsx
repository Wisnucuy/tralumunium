import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { faqItems as defaultFaqs } from '../data/faq';
import { products as defaultProducts } from '../data/products';
import { siteConfig as defaultSiteConfig } from '../data/siteConfig';
import {
  fetchPublicFaqs,
  fetchPublicProducts,
  fetchPublicSiteSettings,
  isSupabaseConfigured,
} from '../lib/supabase';
import type { FaqItem, Product, SiteConfig } from '../types';

interface SiteContentContextValue {
  siteConfig: SiteConfig;
  products: Product[];
  faqs: FaqItem[];
  refreshContent: () => Promise<void>;
}

const SiteContentContext = createContext<SiteContentContextValue>({
  siteConfig: defaultSiteConfig,
  products: defaultProducts,
  faqs: defaultFaqs,
  refreshContent: async () => {},
});

export function SiteContentProvider({
  children,
  skipInitialFetch = false,
}: {
  children: ReactNode;
  skipInitialFetch?: boolean;
}) {
  const [siteConfig, setSiteConfig] = useState<SiteConfig>(defaultSiteConfig);
  const [products, setProducts] = useState<Product[]>(defaultProducts);
  const [faqs, setFaqs] = useState<FaqItem[]>(defaultFaqs);

  const refreshContent = useCallback(async () => {
    if (!isSupabaseConfigured) return;

    const [remoteConfig, remoteProducts, remoteFaqs] = await Promise.all([
      fetchPublicSiteSettings(),
      fetchPublicProducts(),
      fetchPublicFaqs(),
    ]);

    if (remoteConfig) setSiteConfig(remoteConfig);
    if (remoteProducts !== null && (remoteConfig !== null || remoteProducts.length > 0)) {
      setProducts(remoteProducts);
    }
    if (remoteFaqs !== null && (remoteConfig !== null || remoteFaqs.length > 0)) {
      setFaqs(remoteFaqs);
    }
  }, []);

  useEffect(() => {
    if (skipInitialFetch) return;
    void refreshContent();
  }, [refreshContent, skipInitialFetch]);

  return (
    <SiteContentContext.Provider value={{ siteConfig, products, faqs, refreshContent }}>
      {children}
    </SiteContentContext.Provider>
  );
}

export function useSiteContent(): SiteContentContextValue {
  return useContext(SiteContentContext);
}
