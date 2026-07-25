import type { Metadata } from 'next';
import SiteChrome from '@/components/Chrome';
import { DiscoveryList } from '@/components/DiscoveryPanel';
import { discoveriesOf, discoveryFamily } from '@/lib/catalog';
import { IconArrow } from '@/components/icons';

export const metadata: Metadata = {
  title: 'Alternatives — RevolutionHub',
  description: 'Des remplaçants crédibles à des services payants populaires, vérifiés avant publication, avec leur source officielle.',
};

export default function AlternativesPage() {
  const family = discoveryFamily('alternatives');
  const items = discoveriesOf('alternatives');

  return (
    <SiteChrome loader={false}>
      <section className="rh-pagehead">
        <div className="rh-container">
          <div className="rh-breadcrumb">
            <a href="/">RH</a> <span>/</span> <a href="/discovery">DÉCOUVRIR</a> <span>/</span>{' '}
            <span className="tech-accent">ALTERNATIVES</span>
          </div>
          <span className="kicker" style={{ marginTop: 16, display: 'inline-flex', color: 'var(--magenta)' }}>
            {family?.code}
          </span>
          <h1>Alternatives</h1>
          <p>{family?.blurb} {items.length} fiches publiées, chacune avec le service qu’elle remplace et sa date de vérification.</p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 22 }}>
            <button className="rh-btn rh-btn-primary rh-magnetic" data-magnetic="0.2" data-open-submit type="button">
              Proposer une alternative <IconArrow width={16} height={16} />
            </button>
            <a className="rh-btn rh-btn-ghost" href="/free-platforms">Voir les plateformes gratuites</a>
          </div>
        </div>
      </section>

      <section className="rh-section" style={{ paddingTop: 0 }}>
        <div className="rh-container">
          <DiscoveryList items={items} />
        </div>
      </section>
    </SiteChrome>
  );
}
