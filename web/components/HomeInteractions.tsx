'use client';

import { useEffect } from 'react';
import type { FlatDiscovery, Product } from '@/lib/catalog';

declare global {
  interface Window {
    RH_CATALOG?: { products: Product[]; discoveries: FlatDiscovery[] };
    RHInteractions?: { init: (root?: Document | HTMLElement) => void };
  }
}

/**
 * Charge et initialise les micro-interactions côté client.
 * Les pages restent rendues côté serveur : ce composant n'ajoute que le
 * comportement (recherche, palette, quick view, contribution, son…).
 */
export default function HomeInteractions({
  products,
  discoveries,
}: {
  products: Product[];
  discoveries: FlatDiscovery[];
}) {
  useEffect(() => {
    window.RH_CATALOG = { products, discoveries };
    let cancelled = false;
    import('@/lib/interactions.js').then(() => {
      if (!cancelled) window.RHInteractions?.init();
    });
    return () => { cancelled = true; };
  }, [products, discoveries]);

  return null;
}
