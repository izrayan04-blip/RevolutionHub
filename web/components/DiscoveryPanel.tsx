import type { DiscoveryItem, DiscoveryTerminal, FlatDiscovery } from '@/lib/catalog';
import { CategoryIcon, IconCheck, IconArrow } from './icons';

/** Une découverte : nom cliquable (source officielle), résumé, service remplacé, contributeur, vérification. */
export function DiscoverySignal({ item, showFamily = false }: { item: DiscoveryItem | FlatDiscovery; showFamily?: boolean }) {
  const family = (item as FlatDiscovery).familyLabel;
  return (
    <div className="rh-signal">
      <div>
        <div className="s-name">
          <a href={item.url} target="_blank" rel="noopener noreferrer">{item.name} ↗</a>
        </div>
        <div className="s-desc">{item.desc}</div>
        {item.replaces ? <div className="s-replaces">Remplace : {item.replaces}</div> : null}
        <div className="s-author">
          Partagé par <a href="/community">{item.author}</a>
          {showFamily && family ? <> · {family}</> : null}
        </div>
        <div className="rh-verified-line">
          <IconCheck width={12} height={12} /> VÉRIFIÉ {item.verifiedAt} · source officielle
        </div>
      </div>
      <span className="s-tag">{item.tag}</span>
    </div>
  );
}

/** Terminal d'une famille du hub (Plateformes gratuites / Alternatives). */
export function DiscoveryTerminalPanel({
  family,
  href,
  ctaLabel = 'Tout voir',
}: {
  family: DiscoveryTerminal;
  href?: string;
  ctaLabel?: string;
}) {
  return (
    <div className="rh-terminal" data-accent={family.accent}>
      <div className="rh-terminal-head">
        <div className="rh-terminal-ico"><CategoryIcon name={family.icon} /></div>
        <h3>{family.label}</h3>
        <span className="rh-terminal-code tech">{family.code}</span>
      </div>
      <p>{family.blurb}</p>
      {family.items.map((it) => <DiscoverySignal key={it.name} item={it} />)}
      <div style={{ marginTop: 20, display: 'flex', gap: 18, flexWrap: 'wrap' }}>
        {href ? <a className="rh-link" href={href}>{ctaLabel} <IconArrow width={16} height={16} /></a> : null}
        <button className="rh-link" data-open-submit type="button" style={{ background: 'transparent', border: 0, padding: 0, cursor: 'pointer' }}>
          Partager un bon plan <IconArrow width={16} height={16} />
        </button>
      </div>
    </div>
  );
}

/** Liste à plat (vues Alternatives / Plateformes gratuites / récemment vérifié). */
export function DiscoveryList({ items, showFamily = false }: { items: FlatDiscovery[]; showFamily?: boolean }) {
  if (items.length === 0) {
    return <p className="tech" style={{ padding: '40px 0', color: 'var(--text-dim)' }}>{'// aucune découverte publiée pour le moment.'}</p>;
  }
  return (
    <div className="rh-discovery-list">
      {items.map((it) => (
        <div className="rh-terminal" key={it.name} data-accent={it.accent}>
          <DiscoverySignal item={it} showFamily={showFamily} />
        </div>
      ))}
    </div>
  );
}
