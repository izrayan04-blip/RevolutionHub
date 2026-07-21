import type { Metadata } from 'next';
import SiteChrome from '@/components/Chrome';
import { demoOrders, demoShares } from '@/lib/content';
import { euro } from '@/lib/format';
import { IconArrow } from '@/components/icons';

export const metadata: Metadata = { title: 'Mon compte — RevolutionHub' };

export default function AccountPage() {
  const active = demoOrders.filter((o) => o.status === 'Actif').length;
  const spend = demoOrders.reduce((s, o) => s + o.price, 0);

  return (
    <SiteChrome loader={false}>
      <section className="rh-pagehead">
        <div className="rh-container">
          <div className="rh-breadcrumb"><a href="/">RH</a> <span>/</span> <span className="tech-accent">OPÉRATEUR</span></div>
          <span className="kicker" style={{ marginTop: 16, display: 'inline-flex' }}>Espace opérateur</span>
          <h1>Mon compte</h1>
          <p className="rh-demo-note">Aperçu de démonstration — données fictives.</p>
        </div>
      </section>

      <section className="rh-section" style={{ paddingTop: 0 }}>
        <div className="rh-container">
          <div className="rh-account">
            <aside className="rh-account-side">
              <div className="rh-account-id">
                <span className="rh-avatar">RO</span>
                <div>
                  <div style={{ fontWeight: 700 }}>Opérateur</div>
                  <div className="tech">RH-OP-2041</div>
                </div>
              </div>
              <nav className="rh-account-nav" aria-label="Navigation du compte">
                <a className="active" href="#" aria-current="page">Tableau de bord</a>
                <a href="#">Mes accès</a>
                <a href="#">Commandes</a>
                <a href="/cart">Panier</a>
                <a href="#">Paramètres</a>
              </nav>
            </aside>

            <div>
              <div className="rh-metric-grid">
                <div className="rh-metric"><div className="v">{active}</div><div className="l">Accès actifs</div></div>
                <div className="rh-metric"><div className="v">{demoOrders.length}</div><div className="l">Commandes</div></div>
                <div className="rh-metric"><div className="v">{euro(spend)}</div><div className="l">Total dépensé</div></div>
              </div>

              <div className="rh-section-head" style={{ marginBottom: 16 }}>
                <div><span className="kicker">Historique</span><h2 style={{ fontSize: 24 }}>Mes commandes</h2></div>
                <a className="rh-link" href="/shop">Nouvel accès <IconArrow width={16} height={16} /></a>
              </div>

              <table className="rh-table">
                <thead>
                  <tr><th>Dossier</th><th>Produit</th><th>Date</th><th>Renouvellement</th><th>Statut</th><th style={{ textAlign: 'right' }}>Prix</th></tr>
                </thead>
                <tbody>
                  {demoOrders.map((o) => (
                    <tr key={o.id}>
                      <td className="mono">{o.id}</td>
                      <td>{o.product}</td>
                      <td className="mono">{o.date}</td>
                      <td className="mono">{o.renew}</td>
                      <td><span className={`rh-pill ${o.status === 'Actif' ? 'on' : 'off'}`}>{o.status}</span></td>
                      <td className="mono" style={{ textAlign: 'right', color: 'var(--white)' }}>{euro(o.price)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="rh-section-head" style={{ margin: '40px 0 12px' }}>
                <div><span className="kicker" style={{ color: 'var(--violet)' }}>Communauté</span><h2 style={{ fontSize: 24 }}>Mes découvertes partagées</h2></div>
                <button className="rh-link" data-open-submit type="button" style={{ background: 'transparent', border: 0, padding: 0, cursor: 'pointer' }}>Partager <IconArrow width={16} height={16} /></button>
              </div>
              <div className="rh-panel">
                {/* Soumissions en attente (injectées côté client depuis le stockage local) */}
                <div className="rh-shares" data-my-shares />
                {/* Contributions déjà traitées (démonstration) */}
                <div className="rh-shares">
                  {demoShares.map((s) => (
                    <div className="rh-share-row" key={s.name}>
                      <div>
                        <div className="s-name"><a href={s.url} target="_blank" rel="noopener noreferrer">{s.name} ↗</a></div>
                        <div className="s-meta">{s.type} · {s.date} · {s.desc}</div>
                      </div>
                      <span className={`rh-pill ${/publi/i.test(s.status) ? 'on' : 'off'}`}>{s.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteChrome>
  );
}
