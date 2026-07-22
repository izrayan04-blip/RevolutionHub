import {
  categories, popularProducts, offerProducts, discoveries, systemStatus, products, MOTTO,
} from '@/lib/catalog';
import SiteChrome from '@/components/Chrome';
import ProductCard from '@/components/ProductCard';
import CategoryTile from '@/components/CategoryTile';
import {
  IconSearch, IconArrow, IconShield, IconBolt, IconHeadset, IconCheck, CategoryIcon,
} from '@/components/icons';

export default function HomePage() {
  return (
    <SiteChrome>
      {/* ---------------- HERO ---------------- */}
      <section className="rh-hero">
        <div className="rh-container rh-hero-inner">
          <span className="rh-eyebrow">
            <span className="rh-dot" /> {systemStatus.station} · {systemStatus.service}
          </span>
          <h1>Tes plateformes préférées.<br /><span className="grad">À des tarifs révolutionnaires<span className="flick">.</span></span></h1>
          <p className="rh-hero-sub">
            {MOTTO}. Accède à une sélection d’outils, services et abonnements digitaux —
            conditions claires, livraison rapide, accompagnement humain.
          </p>

          <div className="rh-search" data-search>
            <label className="sr-only" htmlFor="rh-q">Rechercher un service ou une plateforme</label>
            <div className="rh-search-shell">
              <IconSearch />
              <input id="rh-q" type="search" autoComplete="off" placeholder="Rechercher Netflix, Spotify, PS Plus, une catégorie…" />
              <a className="rh-btn rh-btn-primary rh-magnetic" data-magnetic="0.2" href="/shop">
                Explorer le shop <IconArrow width={16} height={16} />
              </a>
              <span className="rh-search-scan" />
            </div>
            <div className="rh-suggests" role="listbox" aria-label="Suggestions" />
            <div className="rh-quick-chips">
              <span className="tech">{'// accès rapide'}</span>
              {['Netflix', 'Spotify', 'PlayStation', 'Sport', 'Musique'].map((c) => (
                <button key={c} className="rh-chip" data-chip={c} type="button">{c}</button>
              ))}
            </div>
          </div>

          <div className="rh-hero-cta">
            <a className="rh-btn rh-btn-ghost" href="#offers">Voir les offres du moment</a>
            <a className="rh-btn rh-btn-ghost" href="#discovery">Discovery Hub</a>
          </div>

          <div className="rh-hero-stats">
            <div className="rh-stat"><span className="v">{products.length}+</span><span className="l">Dossiers actifs</span></div>
            <div className="rh-stat"><span className="v">{systemStatus.deliveryEta}</span><span className="l">Livraison estimée</span></div>
            <div className="rh-stat"><span className="v">{systemStatus.uptime}</span><span className="l">Disponibilité</span></div>
            <div className="rh-stat"><span className="v">{systemStatus.online.toLocaleString('fr-FR')}</span><span className="l">Opérateurs en ligne</span></div>
          </div>
        </div>
      </section>

      {/* ---------------- CATÉGORIES ---------------- */}
      <section className="rh-section" id="categories">
        <div className="rh-container">
          <div className="rh-section-head">
            <div>
              <span className="kicker">Secteurs</span>
              <h2>Explore par catégorie</h2>
              <p>Cinq secteurs actifs, d’autres en préparation. Chaque dossier affiche ses conditions.</p>
            </div>
            <a className="rh-link" href="/shop">Tout le shop <IconArrow width={16} height={16} /></a>
          </div>
          <div className="rh-cats">
            {categories.map((c) => <CategoryTile key={c.id} category={c} />)}
          </div>
        </div>
      </section>

      {/* ---------------- PRODUITS POPULAIRES ---------------- */}
      <section className="rh-section" id="popular">
        <div className="rh-container">
          <div className="rh-section-head">
            <div>
              <span className="kicker">Les plus demandés</span>
              <h2>Nos meilleures offres</h2>
              <p>Survole une tuile pour l’aperçu, ou ajoute directement au panier.</p>
            </div>
            <a className="rh-link" href="/shop">Voir tout <IconArrow width={16} height={16} /></a>
          </div>
          <div className="rh-grid">
            {popularProducts.map((p) => <ProductCard key={p.slug} product={p} />)}
          </div>
        </div>
      </section>

      {/* ---------------- OFFRES DU MOMENT ---------------- */}
      <section className="rh-section" id="offers">
        <div className="rh-container">
          <div className="rh-section-head">
            <div>
              <span className="kicker" style={{ color: 'var(--warning)' }}>Fenêtre limitée</span>
              <h2>Offres du moment</h2>
              <p>Sélection à prix réduit. Prix et disponibilités affichés en clair.</p>
            </div>
            <a className="rh-link" href="/shop">Toutes les offres <IconArrow width={16} height={16} /></a>
          </div>
          <div className="rh-offers-marquee" role="region" aria-label="Offres du moment, défilement automatique">
            <div className="rh-offers-track">
              {offerProducts.map((p) => <ProductCard key={p.slug} product={p} />)}
              {offerProducts.map((p) => <ProductCard key={`${p.slug}-dup`} product={p} duplicate />)}
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- DISCOVERY HUB ---------------- */}
      <section className="rh-section" id="discovery">
        <div className="rh-container">
          <div className="rh-section-head">
            <div>
              <span className="kicker" style={{ color: 'var(--violet)' }}>Communauté</span>
              <h2>Discovery Hub</h2>
              <p>Deux terminaux : plateformes réellement gratuites et alternatives crédibles. Chaque signal est modéré et vérifié.</p>
            </div>
            <a className="rh-link" href="/discovery">Ouvrir le hub <IconArrow width={16} height={16} /></a>
          </div>
          <div className="rh-discovery">
            {discoveries.map((t) => (
              <div key={t.id} className="rh-terminal" data-accent={t.accent}>
                <div className="rh-terminal-head">
                  <div className="rh-terminal-ico"><CategoryIcon name={t.icon} /></div>
                  <h3>{t.label}</h3>
                  <span className="rh-terminal-code tech">{t.code}</span>
                </div>
                <p>{t.blurb}</p>
                {t.items.map((it) => (
                  <div className="rh-signal" key={it.name}>
                    <div>
                      <div className="s-name"><a href={it.url} target="_blank" rel="noopener noreferrer">{it.name} ↗</a></div>
                      <div className="s-desc">{it.desc}</div>
                      {it.replaces ? <div className="s-replaces">Remplace : {it.replaces}</div> : null}
                      <div className="s-author">Partagé par <a href="/account">{it.author}</a></div>
                      <div className="rh-verified-line"><IconCheck width={12} height={12} /> VÉRIFIÉ · source officielle</div>
                    </div>
                    <span className="s-tag">{it.tag}</span>
                  </div>
                ))}
                <div style={{ marginTop: 20 }}>
                  <button className="rh-link" data-open-submit type="button" style={{ background: 'transparent', border: 0, padding: 0, cursor: 'pointer' }}>Partager une découverte <IconArrow width={16} height={16} /></button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- RÉASSURANCE ---------------- */}
      <section className="rh-section" id="how">
        <div className="rh-container">
          <div className="rh-section-head">
            <div>
              <span className="kicker">Protocole de confiance</span>
              <h2>Pensé pour un achat serein</h2>
            </div>
          </div>
          <div className="rh-trust">
            {[
              { ico: <IconBolt />, h: 'Livraison rapide', p: 'La plupart des accès livrés en 30 min à 24 h après confirmation.' },
              { ico: <IconShield />, h: 'Garantie remplacement', p: 'Un souci sur un accès ? Remplacement pendant toute la durée.' },
              { ico: <IconCheck />, h: 'Conditions claires', p: 'Nature de l’accès, durée, compatibilité et restrictions affichées.' },
              { ico: <IconHeadset />, h: 'Support humain 7j/7', p: 'Une équipe joignable, réponse en moins de deux heures en moyenne.' },
            ].map((t) => (
              <div className="rh-trust-item" key={t.h}>
                <span className="ico">{t.ico}</span>
                <div><h4>{t.h}</h4><p>{t.p}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteChrome>
  );
}
