import {
  products, activeCategories, productsByCategory, popularProducts, offerProducts, platform,
  type CategoryId,
} from '@/lib/catalog';
import ProductCard from './ProductCard';
import { IconArrow } from './icons';

export default function ShopView({ active }: { active?: CategoryId }) {
  const list = active ? productsByCategory(active) : products;
  const current = active ? activeCategories.find((c) => c.id === active) : null;
  /* Sections commerciales : uniquement sur le catalogue complet (déplacées depuis l'accueil). */
  const showCommercial = !active;

  return (
    <>
      <section className="rh-shop-head">
        <div className="rh-container">
          <div className="rh-breadcrumb">
            <a href="/">RH</a> <span>/</span> <a href="/shop">SHOP</a>
            {current ? <><span>/</span> <span className="tech-accent">{current.label.toUpperCase()}</span></> : null}
          </div>
          <div className="rh-section-head" style={{ marginTop: 16, marginBottom: 8 }}>
            <div>
              <span className="kicker">{current ? `SEC-${current.code}` : 'Catalogue complet'}</span>
              <h2>{current ? current.label : 'Tout le shop'}</h2>
              <p>{current ? current.blurb : 'Tous les dossiers d’accès, toutes catégories confondues.'} {list.length} résultats.</p>
            </div>
            <a className="rh-link" href="/discovery">Discovery Hub <IconArrow width={16} height={16} /></a>
          </div>
          <p className="tech" style={{ color: 'var(--text-dim)', marginBottom: 18 }}>
            {'// contenu commercial RevolutionHub · distinct des contributions de la communauté · livraison annoncée '}{platform.shopDeliveryEta}
          </p>

          <div className="rh-filters" role="navigation" aria-label="Filtrer par catégorie">
            <span className="rh-filter-label">Secteur ::</span>
            <a className={`rh-filter${!active ? ' active' : ''}`} href="/shop" aria-current={!active ? 'page' : undefined}>Tous</a>
            {activeCategories.map((c) => (
              <a key={c.id} className={`rh-filter${active === c.id ? ' active' : ''}`} href={`/shop/${c.id}`} data-accent={c.accent} aria-current={active === c.id ? 'page' : undefined}>
                {c.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Sections déplacées depuis l'accueil : elles vivent désormais dans le shop */}
      {showCommercial && popularProducts.length > 0 && (
        <section className="rh-section" id="popular" style={{ paddingTop: 0 }}>
          <div className="rh-container">
            <div className="rh-section-head">
              <div>
                <span className="kicker">Les plus demandés</span>
                <h2>Nos meilleures offres</h2>
                <p>Survole une tuile pour l’aperçu, ou ajoute directement au panier.</p>
              </div>
            </div>
            <div className="rh-grid">
              {popularProducts.map((p) => <ProductCard key={p.slug} product={p} />)}
            </div>
          </div>
        </section>
      )}

      {showCommercial && offerProducts.length > 0 && (
        <section className="rh-section" id="offers" style={{ paddingTop: 0 }}>
          <div className="rh-container">
            <div className="rh-section-head">
              <div>
                <span className="kicker" style={{ color: 'var(--warning)' }}>Fenêtre limitée</span>
                <h2>Offres du moment</h2>
                <p>Sélection à prix réduit. Prix et disponibilités affichés en clair.</p>
              </div>
            </div>
            <div className="rh-offers-marquee" role="region" aria-label="Offres du moment, défilement automatique">
              <div className="rh-offers-track">
                {offerProducts.map((p) => <ProductCard key={p.slug} product={p} />)}
                {offerProducts.map((p) => <ProductCard key={`${p.slug}-dup`} product={p} duplicate />)}
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="rh-section" style={{ paddingTop: 0 }}>
        <div className="rh-container">
          {showCommercial && (
            <div className="rh-section-head">
              <div>
                <span className="kicker">Catalogue</span>
                <h2>Tous les accès</h2>
              </div>
            </div>
          )}
          {list.length === 0 ? (
            <p className="tech" style={{ padding: '48px 0' }}>{'// aucun dossier dans ce secteur pour le moment.'}</p>
          ) : (
            <div className="rh-grid">
              {list.map((p) => <ProductCard key={p.slug} product={p} />)}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
