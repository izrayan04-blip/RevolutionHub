import type { Metadata } from 'next';
import SiteChrome from '@/components/Chrome';
import { discoveries } from '@/lib/catalog';
import { CategoryIcon, IconCheck, IconArrow } from '@/components/icons';

export const metadata: Metadata = { title: 'Discovery Hub — RevolutionHub', description: 'Plateformes gratuites et alternatives crédibles, vérifiées.' };

export default function DiscoveryPage() {
  return (
    <SiteChrome loader={false}>
      <section className="rh-shop-head">
        <div className="rh-container">
          <div className="rh-breadcrumb"><a href="/">RH</a> <span>/</span> <span className="tech-accent">DISCOVERY HUB</span></div>
          <div className="rh-section-head" style={{ marginTop: 16 }}>
            <div>
              <span className="kicker" style={{ color: 'var(--violet)' }}>Signaux communautaires</span>
              <h2>Discovery Hub</h2>
              <p>Deux terminaux uniquement : plateformes réellement gratuites et alternatives crédibles. Chaque signal est modéré et vérifié avant publication.</p>
            </div>
            <a className="rh-link" href="#submit">Partager une découverte <IconArrow width={16} height={16} /></a>
          </div>
        </div>
      </section>

      <section className="rh-section" style={{ paddingTop: 0 }}>
        <div className="rh-container">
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
                      <div className="s-author">Partagé par <a href="/account">{it.author}</a> · vérifié {it.verifiedAt}</div>
                      <div className="rh-verified-line"><IconCheck width={12} height={12} /> VÉRIFIÉ · source officielle</div>
                    </div>
                    <span className="s-tag">{it.tag}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>

          <div id="submit" className="rh-terminal hud" data-accent="cyan" style={{ marginTop: 24 }}>
            <div className="rh-terminal-head"><h3>Transmettre un signal</h3></div>
            <p>Une plateforme gratuite ou une alternative à recommander ? Envoie-la : un modérateur la vérifie avant publication. Une fois publiée, elle est attribuée à ton pseudo et visible sur ton profil. Aucun contournement, aucune fraude — uniquement des accès légitimes.</p>
            <button className="rh-btn rh-btn-primary rh-magnetic" data-magnetic="0.2" data-open-submit type="button" style={{ marginTop: 8 }}>Proposer une découverte <IconArrow width={16} height={16} /></button>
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
