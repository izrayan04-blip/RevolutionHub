import { products, activeCategories, productsByCategory, type CategoryId } from '@/lib/catalog';
import ProductCard from './ProductCard';
import { IconArrow } from './icons';

export default function ShopView({ active }: { active?: CategoryId }) {
  const list = active ? productsByCategory(active) : products;
  const current = active ? activeCategories.find((c) => c.id === active) : null;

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
            <a className="rh-link" href="/#discovery">Discovery Hub <IconArrow width={16} height={16} /></a>
          </div>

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

      <section className="rh-section" style={{ paddingTop: 0 }}>
        <div className="rh-container">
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
