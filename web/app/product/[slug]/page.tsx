import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { products, productsByCategory } from '@/lib/catalog';
import SiteChrome from '@/components/Chrome';
import ProductCard from '@/components/ProductCard';
import { euro, accentOf } from '@/lib/format';
import { IconBolt, IconShield, IconHeadset, IconCheck, IconArrow } from '@/components/icons';

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = products.find((x) => x.slug === params.slug);
  return { title: p ? `${p.name} ${p.variant} — RevolutionHub`.trim() : 'Produit — RevolutionHub' };
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const p = products.find((x) => x.slug === params.slug);
  if (!p) notFound();
  const related = productsByCategory(p.category).filter((x) => x.slug !== p.slug).slice(0, 5);

  const specs: [string, string][] = [
    ["Nature de l'accès", p.access],
    ['Durée', p.duration],
    ['Livraison', p.delivery],
    ['Compatibilité', p.platforms.join(' · ')],
    ['Régions', p.regions],
    ['Habilitation', p.clearance],
  ];

  return (
    <SiteChrome loader={false}>
      <section className="rh-container" style={{ paddingTop: 32 }}>
        <div className="rh-breadcrumb">
          <a href="/">RH</a> <span>/</span> <a href="/shop">SHOP</a> <span>/</span>{' '}
          <a href={`/shop/${p.category}`}>{p.category.toUpperCase()}</a> <span>/</span>{' '}
          <span className="tech-accent">{p.dossier}</span>
        </div>
      </section>

      <section className="rh-container">
        <div className="rh-product" data-accent={accentOf(p.category)}>
          <div className="rh-product-media hud-4">
            <span className="c c1" /><span className="c c2" /><span className="c c3" /><span className="c c4" />
            <img src={p.image} alt={`${p.name} ${p.variant}`.trim()} width={640} height={800} />
            <div className="rh-card-scrim" />
            <div className="rh-card-top" style={{ pointerEvents: 'none' }}>
              <span className="rh-card-dossier">{p.dossier}</span>
              <span className="rh-clear">◈ {p.clearance}</span>
            </div>
          </div>

          <div>
            <span className="kicker" style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.14em', color: 'var(--accent)', textTransform: 'uppercase' }}>
              {p.category} · dossier {p.dossier}
            </span>
            <h1>{p.name}{p.variant ? <span style={{ color: 'var(--text-dim)' }}> · {p.variant}</span> : null}</h1>
            <p style={{ color: 'var(--text-dim)', fontSize: 17, maxWidth: '52ch' }}>{p.tagline}</p>

            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '18px 0' }}>
              {p.features.map((f) => <span key={f} className="rh-feat">{f}</span>)}
            </div>

            <div className="rh-product-price">
              <span className="now">{euro(p.price)}</span>
              {p.oldPrice ? <span style={{ color: 'var(--text-dim)', textDecoration: 'line-through', fontFamily: 'var(--font-mono)' }}>{euro(p.oldPrice)}</span> : null}
              <span className="tech">/ {p.duration.toLowerCase()}</span>
            </div>

            <div style={{ display: 'flex', gap: 12, alignItems: 'center', margin: '8px 0 24px' }}>
              <button className="rh-btn rh-btn-primary rh-magnetic" data-magnetic="0.2" data-add={p.slug} type="button">
                Ajouter au panier · {euro(p.price)}
              </button>
              <span className="rh-status"><span className="rh-dot" /> En stock · {p.delivery}</span>
            </div>

            <div className="rh-qv-specs" style={{ gridTemplateColumns: '1fr 1fr' }}>
              {specs.map(([k, v]) => (
                <div className="rh-qv-spec" key={k}><div className="k">{k}</div><div className="v">{v}</div></div>
              ))}
            </div>

            <p className="rh-qv-restr" style={{ marginTop: 20 }}>
              <strong>Restrictions :</strong> {p.limitations} Pré-requis : {p.requirements}.
            </p>

            <div style={{ display: 'grid', gap: 12, marginTop: 24 }}>
              <div className="rh-trust-item"><span className="ico"><IconBolt /></span><div><h4>Livraison</h4><p>{p.delivery} après confirmation.</p></div></div>
              <div className="rh-trust-item"><span className="ico"><IconShield /></span><div><h4>Garantie</h4><p>{p.warranty}.</p></div></div>
              <div className="rh-trust-item"><span className="ico"><IconHeadset /></span><div><h4>Support</h4><p>{p.support}.</p></div></div>
            </div>

            <p className="rh-verified-line" style={{ marginTop: 18 }}><IconCheck width={12} height={12} /> VÉRIFIÉ — données de démonstration</p>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="rh-section">
          <div className="rh-container">
            <div className="rh-section-head">
              <div><span className="kicker">Même secteur</span><h2>Dossiers associés</h2></div>
              <a className="rh-link" href={`/shop/${p.category}`}>Tout {p.category} <IconArrow width={16} height={16} /></a>
            </div>
            <div className="rh-grid">
              {related.map((r) => <ProductCard key={r.slug} product={r} />)}
            </div>
          </div>
        </section>
      )}
    </SiteChrome>
  );
}
