import { redirect } from 'next/navigation';

/** Route cible `/discover` : le hub vit sur `/discovery` (route existante conservée). */
export default function DiscoverAlias() {
  redirect('/discovery');
}
