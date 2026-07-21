'use client';

import { useEffect } from 'react';
import type { Product } from '@/lib/catalog';

declare global {
  interface Window {
    RH_CATALOG?: { products: Product[] };
    RHInteractions?: { init: (root?: Document | HTMLElement) => void };
  }
}

/**
 * Charge et initialise les micro-interactions côté client.
 * L'accueil reste entièrement rendu côté serveur : ce composant n'ajoute
 * que le comportement (pointeur, tilt, palette, quick view, panier, son).
 */
export default function HomeInteractions({ products }: { products: Product[] }) {
  useEffect(() => {
    window.RH_CATALOG = { products };
    let cancelled = false;
    import('@/lib/interactions.js').then(() => {
      if (!cancelled) window.RHInteractions?.init();
    });
    return () => { cancelled = true; };
  }, [products]);

  return null;
}
