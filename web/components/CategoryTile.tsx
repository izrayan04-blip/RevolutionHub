import type { Category } from '@/lib/catalog';
import { CategoryIcon, IconArrow } from './icons';

export default function CategoryTile({ category }: { category: Category }) {
  const c = category;

  const inner = (
    <>
      <div className="rh-cat-top">
        <div className="rh-cat-ico"><CategoryIcon name={c.icon} /></div>
        {c.soon ? <span className="rh-cat-soon-tag">Classifié</span> : <span className="rh-cat-code">SEC-{c.code}</span>}
      </div>
      <h3>{c.label}</h3>
      <p>{c.blurb}</p>
      <div className="rh-cat-count">
        {c.soon ? '// en préparation' : (
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            {c.count} dossiers <IconArrow width={14} height={14} />
          </span>
        )}
      </div>
    </>
  );

  if (c.soon) {
    return <div className="rh-cat soon" data-accent={c.accent} aria-disabled="true">{inner}</div>;
  }
  return <a className="rh-cat" data-accent={c.accent} href={`/shop/${c.id}`}>{inner}</a>;
}
