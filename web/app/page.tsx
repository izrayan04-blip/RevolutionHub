import {
  discoveries, discoveriesOf, recentlyVerified, discoveryTags, platform, PROMISE, products,
} from '@/lib/catalog';
import SiteChrome from '@/components/Chrome';
import { DiscoveryTerminalPanel, DiscoveryList } from '@/components/DiscoveryPanel';
import {
  IconSearch, IconArrow, IconShield, IconCheck, IconEye, CategoryIcon,
} from '@/components/icons';

export default function HomePage() {
  const free = discoveries.find((f) => f.id === 'free')!;
  const alternatives = discoveries.find((f) => f.id === 'alternatives')!;

  return (
    <SiteChrome>
      {/* ---------------- HERO — DÉCOUVERTE ---------------- */}
      <section className="rh-hero">
        <div className="rh-container rh-hero-inner">
          <span className="rh-eyebrow">
            <span className="rh-dot" /> {platform.station} · RÉSEAU COMMUNAUTAIRE
          </span>
          <h1>Découvre mieux.<br /><span className="grad">Dépense moins<span className="flick">.</span></span></h1>
          <p className="rh-hero-sub">
            Bons plans, alternatives crédibles et plateformes gratuites — partagés par la communauté,
            vérifiés avant publication, avec la source officielle de chaque service.
          </p>

          <div className="rh-search" data-search>
            <label className="sr-only" htmlFor="rh-q">Rechercher une découverte, une alternative ou un service</label>
            <div className="rh-search-shell">
              <IconSearch />
              <input id="rh-q" type="search" autoComplete="off" placeholder="Que veux-tu remplacer, trouver ou économiser ?" />
              <a className="rh-btn rh-btn-primary rh-magnetic" data-magnetic="0.2" href="/discovery">
                Explorer les découvertes <IconArrow width={16} height={16} />
              </a>
              <span className="rh-search-scan" />
            </div>
            <div className="rh-suggests" role="listbox" aria-label="Suggestions" />
            <div className="rh-quick-chips">
              <span className="tech">{'// besoins couverts'}</span>
              {discoveryTags.map((t) => (
                <button key={t} className="rh-chip" data-chip={t} type="button">{t}</button>
              ))}
            </div>
          </div>

          <div className="rh-hero-cta">
            <button className="rh-btn rh-btn-ghost" data-open-submit type="button">Partager un bon plan</button>
            <a className="rh-btn rh-btn-ghost" href="/community#protocole">Comment on vérifie</a>
          </div>

          {/* Accès rapides — chaque entrée mène à un contenu réel */}
          <div className="rh-quick-access">
            <a className="rh-quick" href="/alternatives" data-accent="magenta">
              <span className="ico"><CategoryIcon name="switch" width={18} height={18} /></span>
              <span><span className="t">Trouver une alternative</span><span className="s">{discoveriesOf('alternatives').length} fiches</span></span>
            </a>
            <a className="rh-quick" href="/free-platforms" data-accent="violet">
              <span className="ico"><CategoryIcon name="gift" width={18} height={18} /></span>
              <span><span className="t">Plateformes gratuites</span><span className="s">{discoveriesOf('free').length} fiches</span></span>
            </a>
            <a className="rh-quick" href="/discovery" data-accent="cyan">
              <span className="ico"><IconEye width={18} height={18} /></span>
              <span><span className="t">Tout le hub</span><span className="s">{platform.published} découvertes</span></span>
            </a>
            <a className="rh-quick" href="/community" data-accent="blue">
              <span className="ico"><IconShield width={18} height={18} /></span>
              <span><span className="t">Communauté</span><span className="s">{platform.contributors} contributeurs</span></span>
            </a>
          </div>
        </div>
      </section>

      {/* ---------------- DISCOVERY HUB — CŒUR DE L'ACCUEIL ---------------- */}
      <section className="rh-section" id="discovery" style={{ paddingTop: 0 }}>
        <div className="rh-container">
          <div className="rh-section-head">
            <div>
              <span className="kicker">Discovery Hub</span>
              <h2>Deux familles, une exigence</h2>
              <p>Plateformes réellement gratuites et alternatives crédibles. Chaque fiche pointe vers sa source officielle et affiche sa date de vérification.</p>
            </div>
            <a className="rh-link" href="/discovery">Ouvrir le hub <IconArrow width={16} height={16} /></a>
          </div>
          <div className="rh-discovery">
            <DiscoveryTerminalPanel family={free} href="/free-platforms" ctaLabel="Toutes les plateformes gratuites" />
            <DiscoveryTerminalPanel family={alternatives} href="/alternatives" ctaLabel="Toutes les alternatives" />
          </div>
        </div>
      </section>

      {/* ---------------- RÉCEMMENT VÉRIFIÉ ---------------- */}
      <section className="rh-section" id="verified">
        <div className="rh-container">
          <div className="rh-section-head">
            <div>
              <span className="kicker" style={{ color: 'var(--verified)' }}>Contrôle le plus récent</span>
              <h2>Récemment vérifié</h2>
              <p>Les dernières fiches passées en revue, de la vérification la plus récente à la plus ancienne.</p>
            </div>
            <a className="rh-link" href="/discovery">Tout le hub <IconArrow width={16} height={16} /></a>
          </div>
          <DiscoveryList items={recentlyVerified.slice(0, 4)} showFamily />
        </div>
      </section>

      {/* ---------------- PROTOCOLE DE VÉRIFICATION ---------------- */}
      <section className="rh-section" id="protocole">
        <div className="rh-container">
          <div className="rh-section-head">
            <div>
              <span className="kicker">Protocole</span>
              <h2>Pourquoi c’est fiable</h2>
              <p>Aucune fiche n’est publiée sans contrôle. Le parcours d’une contribution est public.</p>
            </div>
            <a className="rh-link" href="/community#protocole">Le détail <IconArrow width={16} height={16} /></a>
          </div>
          <div className="rh-trust">
            {[
              { ico: <IconShield />, h: 'Source officielle', p: 'Chaque fiche renvoie au site officiel du service, jamais à un miroir ou un lien détourné.' },
              { ico: <IconCheck />, h: 'Vérifié avant publication', p: 'Une contribution passe en révision. Elle n’apparaît qu’après validation par la modération.' },
              { ico: <IconEye />, h: 'Limites annoncées', p: 'Modèle tarifaire, compte requis, restrictions : ce qui coince est écrit, pas caché.' },
              { ico: <CategoryIcon name="spark" />, h: 'Attribution', p: 'Le contributeur à l’origine du signal est crédité sur la fiche publiée.' },
            ].map((t) => (
              <div className="rh-trust-item" key={t.h}>
                <span className="ico">{t.ico}</span>
                <div><h4>{t.h}</h4><p>{t.p}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- CTA CONTRIBUTION ---------------- */}
      <section className="rh-section" id="contribuer" style={{ paddingTop: 0 }}>
        <div className="rh-container">
          <div className="rh-terminal hud" data-accent="cyan">
            <div className="rh-terminal-head"><h3>Tu connais un bon plan ?</h3></div>
            <p>
              Une plateforme gratuite, une alternative crédible, une offre légitime ? Propose-la : la modération
              la vérifie, puis elle est publiée à ton nom. Aucun contournement, aucune fraude.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 8 }}>
              <button className="rh-btn rh-btn-primary rh-magnetic" data-magnetic="0.2" data-open-submit type="button">
                Partager un bon plan <IconArrow width={16} height={16} />
              </button>
              <a className="rh-btn rh-btn-ghost" href="/how-it-works">Comment ça marche</a>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- APERÇU DISCRET DU SHOP ---------------- */}
      <section className="rh-section" id="shop-teaser" style={{ paddingTop: 0 }}>
        <div className="rh-container">
          <div className="rh-shop-teaser">
            <div>
              <span className="tech">{'// espace commercial séparé'}</span>
              <h3 style={{ marginTop: 8 }}>Le shop RevolutionHub</h3>
              <p>
                Accès payants proposés par RevolutionHub, avec nature de l’accès, durée, livraison, compatibilité,
                restrictions, garantie et support. Distinct des contributions de la communauté.
              </p>
            </div>
            <a className="rh-btn rh-btn-ghost" href="/shop">
              Voir le shop ({products.length}) <IconArrow width={16} height={16} />
            </a>
          </div>
          <p className="tech" style={{ marginTop: 14, color: 'var(--text-dim)' }}>{PROMISE}</p>
        </div>
      </section>
    </SiteChrome>
  );
}
