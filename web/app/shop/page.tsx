import type { Metadata } from 'next';
import SiteChrome from '@/components/Chrome';
import ShopView from '@/components/ShopView';

export const metadata: Metadata = { title: 'Shop — RevolutionHub', description: 'Tous les dossiers d’accès digitaux.' };

export default function ShopPage() {
  return (
    <SiteChrome loader={false}>
      <ShopView />
    </SiteChrome>
  );
}
