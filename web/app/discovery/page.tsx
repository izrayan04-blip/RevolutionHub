import type { Metadata } from 'next';
import SiteChrome from '@/components/Chrome';
import { DiscoveryTerminalPanel, DiscoveryList } from '@/components/DiscoveryPanel';
import { discoveries, recentlyVerified, discoveryTags, platform } from '@/lib/catalog';
import { IconArrow } from '@/components/icons';

export const metadata: Metadata = {
  title: 'Discovery Hub — RevolutionHub',
  description: 'Plateformes gratuites et alternatives crédibles, vérifiées avant publication, avec leur source officielle.',
};

export default function DiscoveryPage() {
  return (
    <SiteChrome loader={false}>
      <section className="rh-pagehead">
        <div className="rh-container">
          <div className="rh-breadcrumb"><a href="/">RH</a> <span>/</span> <span className="tech-accent">DÉCOUVRIR</span></div>
          <span className="kicker" style={{ marginTop: 16, display: 'inline-flex', color: 'var(--violet)' }}>Signaux communautaires</span>
          <h1>Discovery Hub</h1>
          <p>
            Deux familles uniquement : plateformes réellement gratuites et alternatives crédibles.
            {' '}{platform.published} fiches publiées, chacune vérifiée avant mise en ligne et reliée à sa source officielle.
          </p>

          {/* Vues transversales — dérivées des données publiées */}
          <div className="rh-filters" role="navigation" aria-label="Vues du hub" style={{ marginTop: 22 }}>
            <span className="rh-filter-label">Vue ::</span>
            <a className="rh-filter active" href="/discovery" aria-current="page">Tout</a>
            <a className="rh-filter" href="/free-platforms" data-accent="violet">Gratuit</a>
            <a className="rh-filter" href="/alternatives" data-accent="magenta">Alternatives</a>
            <a className="rh-filter" href="#recent">Récemment vérifié</a>
          </div>
          <div className="rh-quick-chips" style={{ marginTop: 14 }}>
            <span className="tech">{'// besoins'}</span>
            {discoveryTags.map((t) => (
              <button key={t} className="rh-chip" data-chip={t} type="button">{t}</button>
            ))}
          </div>
        </div>
      </section>

      <section className="rh-section" style={{ paddingTop: 0 }}>
        <div className="rh-container">
          <div className="rh-discovery">
            {discoveries.map((f) => (
              <DiscoveryTerminalPanel
                key={f.id}
                family={f}
                href={f.id === 'free' ? '/free-platforms' : '/alternatives'}
                ctaLabel={f.id === 'free' ? 'Toutes les plateformes gratuites' : 'Toutes les alternatives'}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="rh-section" id="recent" style={{ paddingTop: 0 }}>
        <div className="rh-container">
          <div className="rh-section-head">
            <div>
              <span className="kicker" style={{ color: 'var(--verified)' }}>Contrôle le plus récent</span>
              <h2>Récemment vérifié</h2>
              <p>Toutes les fiches, du contrôle le plus récent au plus ancien.</p>
            </div>
            <a className="rh-link" href="/community#protocole">Protocole <IconArrow width={16} height={16} /></a>
          </div>
          <DiscoveryList items={recentlyVerified} showFamily />
        </div>
      </section>

      <section className="rh-section" id="submit" style={{ paddingTop: 0 }}>
        <div className="rh-container">
          <div className="rh-terminal hud" data-accent="cyan">
            <div className="rh-terminal-head"><h3>Transmettre un signal</h3></div>
            <p>
              Une plateforme gratuite ou une alternative à recommander ? Envoie-la : un modérateur la vérifie
              avant publication. Une fois publiée, elle est attribuée à ton pseudo et visible sur ton profil.
              Aucun contournement, aucune fraude — uniquement des accès légitimes.
            </p>
            <button className="rh-btn rh-btn-primary rh-magnetic" data-magnetic="0.2" data-open-submit type="button" style={{ marginTop: 8 }}>
              Proposer une découverte <IconArrow width={16} height={16} />
            </button>
          </div>

          <div className="rh-terminal" data-accent="violet" style={{ marginTop: 24 }}>
            <div className="rh-terminal-head"><h3>Tes propositions</h3><span className="rh-terminal-code tech">EN VÉRIFICATION</span></div>
            <p>Les signaux que tu as soumis, en attente de validation par la modération.</p>
            <div className="rh-shares" data-pending-shares />
          </div>
        </div>
      </section>
    </SiteChrome>
  );
}
