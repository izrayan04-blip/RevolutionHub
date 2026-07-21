import type { Product } from '@/lib/catalog';
import { euro, accentOf } from '@/lib/format';
import { IconEye, IconBolt } from './icons';

/** Tuile produit pleine-image + overlays HUD. Interactions via lib/interactions.js. */
export default function ProductCard({ product, duplicate = false }: { product: Product; duplicate?: boolean }) {
  const p = product;
  const t = duplicate ? -1 : undefined;
  return (
    <article className="rh-card" data-accent={accentOf(p.category)} data-tilt="4" aria-hidden={duplicate || undefined}>
      <a className="rh-card-media" href={`/product/${p.slug}`} aria-label={`${p.name} ${p.variant} — voir le dossier`} tabIndex={t}>
        <img src={p.image} alt={`${p.name} ${p.variant}`.trim()} width={480} height={600} loading="lazy" />
        <div className="rh-card-scrim" />
        <div className="rh-card-glow" />
        <div className="rh-card-scan" />
      </a>

      <div className="rh-card-top" style={{ pointerEvents: 'none' }}>
        <span className="rh-card-dossier">{p.dossier}</span>
        {p.badges.length > 0 && (
          <span className="rh-card-badges">
            {p.badges.map((b) => <span key={b} className={`rh-badge rh-badge-${b}`}>{b}</span>)}
          </span>
        )}
      </div>

      <div className="rh-card-bottom">
        <div className="rh-card-feats">
          {p.features.map((f) => <span key={f} className="rh-feat">{f}</span>)}
        </div>
        <div className="rh-card-row">
          <div className="rh-card-price">
            <span className="now">
              {euro(p.price)}
              {p.oldPrice ? <span className="was">{euro(p.oldPrice)}</span> : null}
            </span>
            <span className="sub"><IconBolt width={10} height={10} style={{ verticalAlign: '-1px' }} /> {p.delivery}</span>
          </div>
          <div className="rh-card-actions">
            <button className="rh-eye" data-qv={p.slug} type="button" aria-label={`Aperçu de ${p.name}`} tabIndex={t}>
              <IconEye width={16} height={16} />
            </button>
            <button className="rh-add rh-magnetic" data-add={p.slug} data-magnetic="0.25" type="button" tabIndex={t}>Ajouter</button>
          </div>
        </div>
      </div>
    </article>
  );
}
