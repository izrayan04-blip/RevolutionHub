import type { Metadata } from 'next';
import SiteChrome from '@/components/Chrome';
import { DiscoveryList } from '@/components/DiscoveryPanel';
import { discoveriesOf, discoveryFamily } from '@/lib/catalog';
import { IconArrow } from '@/components/icons';

export const metadata: Metadata = {
  title: 'Plateformes gratuites — RevolutionHub',
  description: 'Des services légaux réellement gratuits, vérifiés avant publication, avec leur source officielle et leurs limites.',
};

export default function FreePlatformsPage() {
  const family = discoveryFamily('free');
  const items = discoveriesOf('free');

  return (
    <SiteChrome loader={false}>
      <section className="rh-pagehead">
        <div className="rh-container">
          <div className="rh-breadcrumb">
            <a href="/">RH</a> <span>/</span> <a href="/discovery">DÉCOUVRIR</a> <span>/</span>{' '}
            <span className="tech-accent">PLATEFORMES GRATUITES</span>
          </div>
          <span className="kicker" style={{ marginTop: 16, display: 'inline-flex', color: 'var(--violet)' }}>
            {family?.code}
          </span>
          <h1>Plateformes gratuites</h1>
          <p>{family?.blurb} {items.length} fiches publiées, chacune renvoyant à son site officiel.</p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 22 }}>
            <button className="rh-btn rh-btn-primary rh-magnetic" data-magnetic="0.2" data-open-submit type="button">
              Proposer une plateforme <IconArrow width={16} height={16} />
            </button>
            <a className="rh-btn rh-btn-ghost" href="/alternatives">Voir les alternatives</a>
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
