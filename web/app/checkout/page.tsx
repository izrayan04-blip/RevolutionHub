import type { Metadata } from 'next';
import SiteChrome from '@/components/Chrome';
import { products } from '@/lib/catalog';
import { demoCart } from '@/lib/content';
import { euro } from '@/lib/format';
import { IconShield, IconLock } from '@/components/icons';

export const metadata: Metadata = { title: 'Paiement — RevolutionHub' };

export default function CheckoutPage() {
  const lines = demoCart.map((l) => products.find((x) => x.slug === l.slug)!).filter(Boolean);
  const total = lines.reduce((s, p) => s + p.price, 0);

  return (
    <SiteChrome loader={false}>
      <section className="rh-pagehead">
        <div className="rh-container">
          <div className="rh-breadcrumb"><a href="/">RH</a> <span>/</span> <a href="/cart">PANIER</a> <span>/</span> <span className="tech-accent">PAIEMENT</span></div>
          <span className="kicker" style={{ marginTop: 16, display: 'inline-flex' }}>Terminal sécurisé</span>
          <h1>Finaliser la commande</h1>
          <p className="rh-secure-note" style={{ marginTop: 10 }}><IconLock width={14} height={14} /> Connexion chiffrée · les détails de paiement sont saisis chez le prestataire, jamais sur RevolutionHub.</p>
        </div>
      </section>

      <section className="rh-section" style={{ paddingTop: 0 }}>
        <div className="rh-container">
          <div className="rh-checkout">
            <div className="rh-panel">
              <form className="rh-form" aria-label="Formulaire de paiement (démonstration)">
                <div className="rh-field">
                  <label htmlFor="co-email">Email de livraison</label>
                  <input id="co-email" className="rh-input" type="email" inputMode="email" placeholder="operateur@exemple.com" autoComplete="email" />
                </div>

                <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
                  <legend style={{ fontFamily: 'var(--font-mono)', fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-dim)', marginBottom: 8 }}>Moyen de paiement</legend>
                  <div className="rh-radio-group">
                    <label className="rh-radio"><input type="radio" name="pay" defaultChecked /> <span>Carte bancaire <span className="tech" style={{ marginLeft: 6 }}>Visa · Mastercard</span></span></label>
                    <label className="rh-radio"><input type="radio" name="pay" /> <span>PayPal</span></label>
                    <label className="rh-radio"><input type="radio" name="pay" /> <span>Crypto <span className="tech" style={{ marginLeft: 6 }}>BTC · USDT</span></span></label>
                  </div>
                </fieldset>

                <button className="rh-btn rh-btn-primary rh-magnetic" data-magnetic="0.2" type="button" style={{ marginTop: 8 }}>
                  Continuer vers le prestataire · {euro(total)}
                </button>
                <p className="rh-demo-note">Démonstration — aucun paiement réel n’est traité.</p>
              </form>
            </div>

            <aside className="rh-summary">
              <h3 style={{ fontSize: 16, textTransform: 'uppercase', marginBottom: 12 }}>Commande</h3>
              {lines.map((p) => (
                <div className="rh-summary-row" key={p.slug}>
                  <span style={{ color: 'var(--text-dim)' }}>{p.name}</span>
                  <span className="mono">{euro(p.price)}</span>
                </div>
              ))}
              <div className="rh-summary-row"><span style={{ color: 'var(--text-dim)' }}>Livraison numérique</span><span className="mono" style={{ color: 'var(--verified)' }}>Incluse</span></div>
              <div className="rh-summary-row total"><span>Total</span><span>{euro(total)}</span></div>
              <p className="rh-secure-note" style={{ marginTop: 14, justifyContent: 'center' }}><IconShield width={14} height={14} /> Garantie remplacement incluse</p>
            </aside>
          </div>
        </div>
      </section>
    </SiteChrome>
  );
}
