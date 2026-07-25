// Typed facade over the shared plain-JS catalog (single source of truth for
// the Next app and the standalone preview). See ./catalog.js.
// @ts-ignore — plain JS module (allowJs), types déclarés ci-dessous.
import * as data from './catalog.js';

export type CategoryId =
  | 'streaming' | 'sport' | 'musique' | 'social' | 'gaming'
  | 'creation' | 'productivite' | 'ia';

export type Accent = 'cyan' | 'blue' | 'violet' | 'magenta' | 'indigo';

export interface Category {
  id: CategoryId;
  label: string;
  code: string;
  accent: Accent;
  icon: string;
  count: number;
  soon: boolean;
  blurb: string;
}

export interface Product {
  slug: string;
  name: string;
  variant: string;
  brand: string;
  category: CategoryId;
  clearance: string;
  dossier: string;
  tagline: string;
  features: string[];
  access: string;
  duration: string;
  delivery: string;
  price: number;
  oldPrice?: number;
  currency: string;
  regions: string;
  stock: 'in_stock' | 'low' | 'out';
  platforms: string[];
  requirements: string;
  limitations: string;
  warranty: string;
  support: string;
  badges: string[];
  popular: boolean;
  offer: boolean;
  image: string;
}

export interface DiscoveryItem {
  name: string;
  desc: string;
  replaces?: string;
  tag: string;
  url: string;
  author: string;
  verifiedAt: string;
}

export interface DiscoveryTerminal {
  id: 'free' | 'alternatives';
  label: string;
  code: string;
  accent: Accent;
  icon: string;
  blurb: string;
  items: DiscoveryItem[];
}

export const IS_DEMO: boolean = data.IS_DEMO;
export const MOTTO: string = data.MOTTO;
export const PROMISE: string = data.PROMISE;
export const categories: Category[] = data.categories;
export const products: Product[] = data.products;
export const popularProducts: Product[] = data.popularProducts;
export const offerProducts: Product[] = data.offerProducts;
export const productsByCategory: (id: CategoryId) => Product[] = data.productsByCategory;
export const discoveries: DiscoveryTerminal[] = data.discoveries;

export type DiscoveryFamilyId = 'free' | 'alternatives';

export interface FlatDiscovery extends DiscoveryItem {
  family: DiscoveryFamilyId;
  familyLabel: string;
  accent: Accent;
}

export const allDiscoveries: FlatDiscovery[] = data.allDiscoveries;
export const discoveryFamily: (id: DiscoveryFamilyId) => DiscoveryTerminal | undefined = data.discoveryFamily;
export const discoveriesOf: (id: DiscoveryFamilyId) => FlatDiscovery[] = data.discoveriesOf;
export const contributors: string[] = data.contributors;
export const discoveryTags: string[] = data.discoveryTags;
export const recentlyVerified: FlatDiscovery[] = data.recentlyVerified;

export const platform: {
  station: string;
  published: number;
  families: number;
  contributors: number;
  shopDeliveryEta: string;
} = data.platform;

export const activeCategories = categories.filter((c) => !c.soon);
