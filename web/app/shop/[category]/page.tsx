import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import SiteChrome from '@/components/Chrome';
import ShopView from '@/components/ShopView';
import { activeCategories, type CategoryId } from '@/lib/catalog';

export function generateStaticParams() {
  return activeCategories.map((c) => ({ category: c.id }));
}

export function generateMetadata({ params }: { params: { category: string } }): Metadata {
  const c = activeCategories.find((x) => x.id === params.category);
  return { title: c ? `${c.label} — RevolutionHub` : 'Shop — RevolutionHub' };
}

export default function CategoryPage({ params }: { params: { category: string } }) {
  const c = activeCategories.find((x) => x.id === params.category);
  if (!c) notFound();
  return (
    <SiteChrome loader={false}>
      <ShopView active={c.id as CategoryId} />
    </SiteChrome>
  );
}
