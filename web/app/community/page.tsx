import type { Metadata } from 'next';
import SiteChrome from '@/components/Chrome';
import { DiscoverySignal } from '@/components/DiscoveryPanel';
import { allDiscoveries, contributors, platform, discoveries } from '@/lib/catalog';
import { moderationWorkflow, communityRules } from '@/lib/content';
import { IconArrow, IconShield, IconCheck } from '@/components/icons';

export const metadata: Metadata = {
  title: 'Communauté — RevolutionHub',
  description: 'Le réseau de contributeurs, le protocole de vérification et le cycle de vie d’une contribution.',
};

export default function CommunityPage() {
  /* Rien d'inventé : tout est dérivé des découvertes publiées. */
  const byContributor = contributors
    .map((name) => ({ name, items: allDiscoveries.filter((d) => d.author === name) }))
    .sort((a, b) => b.items.length - a.items.length || a.name.localeCompare(b.name));

  return (
    <SiteChrome loader={false}>
      <section className="rh-pagehead">
        <div className="rh-container">
          <div className="rh-breadcrumb"><a href="/">RH</a> <span>/</span> <span className="tech-accent">COMMUNAUTÉ</span></div>
          <span className="kicker" style={{ marginTop: 16, display: 'inline-flex' }}>Le réseau</span>
          <h1>Communauté</h1>
          <p>
            Les découvertes du hub viennent de contributeurs. Chaque proposition est contrôlée avant publication,
            puis créditée. Voici qui contribue, comment on vérifie et ce qu’on refuse.
          </p>
          <div className="rh-metric-grid" style={{ marginTop: 26 }}>
            <div className="rh-metric"><div className="v">{platform.published}</div><div className="l">Découvertes publiées</div></div>
            <div className="rh-metric"><div className="v">{platform.contributors}</div><div className="l">Contributeurs crédités</div></div>
            <div className="rh-metric"><div className="v">{platform.families}</div><div className="l">Familles du hub</div></div>
          </div>
        </div>
      </section>

      {/* ---------------- PROTOCOLE ---------------- */}
      <section className="rh-section" id="protocole" style={{ paddingTop: 0 }}>
        <div className="rh-container">
          <div className="rh-section-head">
            <div>
              <span className="kicker" style={{ color: 'var(--verified)' }}>Protocole de vérification</span>
              <h2>Le trajet d’une contribution</h2>
              <p>Un signal ne devient une fiche publique qu’au bout de ce parcours.</p>
            </div>
          </div>
          <div className="rh-steps">
            {moderationWorkflow.slice(0, 4).map((s, i) => (
              <div className="rh-step" key={s.code} data-accent={['cyan', 'blue', 'violet', 'magenta'][i]}>
                <div className="rh-step-top">
                  <span className="rh-step-n">0{i + 1}</span>
                </div>
                <h3>{s.label}</h3>
                <p>{s.desc}</p>
                <span className="rh-step-code">ÉTAT · {s.code}</span>
              </div>
            ))}
          </div>
          <div className="rh-panel" style={{ marginTop: 20 }}>
            <div className="tech" style={{ marginBottom: 12 }}>{'// après publication'}</div>
            <div className="rh-shares">
              {moderationWorkflow.slice(4).map((s) => (
                <div className="rh-share-row" key={s.code}>
                  <div>
                    <div className="s-name">{s.label}</div>
                    <div className="s-meta">{s.desc}</div>
                  </div>
                  <span className="rh-pill off">{s.code}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- RÈGLES ---------------- */}
      <section className="rh-section" style={{ paddingTop: 0 }}>
        <div className="rh-container">
          <div className="rh-section-head">
            <div>
              <span className="kicker">Engagements</span>
              <h2>Ce qu’on accepte, ce qu’on refuse</h2>
            </div>
          </div>
          <div className="rh-panel">
            <div className="rh-shares">
              {communityRules.map((r) => (
                <div className="rh-share-row" key={r}>
                  <div className="s-meta" style={{ fontFamily: 'var(--font-body)', fontSize: 14, color: 'var(--text)' }}>{r}</div>
                  <span style={{ color: 'var(--verified)' }}><IconCheck width={16} height={16} /></span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- CONTRIBUTEURS ---------------- */}
      <section className="rh-section" id="contributeurs" style={{ paddingTop: 0 }}>
        <div className="rh-container">
          <div className="rh-section-head">
            <div>
              <span className="kicker" style={{ color: 'var(--violet)' }}>Crédits</span>
              <h2>Contributeurs</h2>
              <p>Chaque fiche publiée est attribuée à son auteur.</p>
            </div>
          </div>
          <div className="rh-discovery-list">
            {byContributor.map((c) => (
              <div className="rh-terminal" key={c.name} data-accent="violet">
                <div className="rh-terminal-head">
                  <span className="rh-avatar" aria-hidden="true">{c.name.slice(0, 2).toUpperCase()}</span>
                  <h3 style={{ fontSize: 18 }}>{c.name}</h3>
                  <span className="rh-terminal-code tech">
                    {c.items.length} fiche{c.items.length > 1 ? 's' : ''}
                  </span>
                </div>
                {c.items.map((it) => <DiscoverySignal key={it.name} item={it} showFamily />)}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- CONTRIBUER ---------------- */}
      <section className="rh-section" id="contribuer" style={{ paddingTop: 0 }}>
        <div className="rh-container">
          <div className="rh-terminal hud" data-accent="cyan">
            <div className="rh-terminal-head"><h3>Partager un bon plan</h3></div>
            <p>
              Propose une plateforme gratuite ou une alternative : indique le service, son lien officiel et ce
              qu’il remplace. La modération vérifie, puis publie à ton nom.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 8 }}>
              <button className="rh-btn rh-btn-primary rh-magnetic" data-magnetic="0.2" data-open-submit type="button">
                Proposer une découverte <IconArrow width={16} height={16} />
              </button>
              {discoveries.map((f) => (
                <a key={f.id} className="rh-btn rh-btn-ghost" href={f.id === 'free' ? '/free-platforms' : '/alternatives'}>
                  {f.label}
                </a>
              ))}
            </div>
            <p className="rh-secure-note" style={{ marginTop: 16 }}>
              <IconShield width={13} height={13} /> Aucune fiche publiée sans contrôle · refus motivé en privé
            </p>
          </div>
        </div>
      </section>
    </SiteChrome>
  );
}
