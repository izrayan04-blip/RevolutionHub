import type { Metadata } from 'next';
import SiteChrome from '@/components/Chrome';
import { products } from '@/lib/catalog';
import { demoCart } from '@/lib/content';
import { euro } from '@/lib/format';
import { IconArrow, IconShield, IconClose } from '@/components/icons';

export const metadata: Metadata = { title: 'Panier — RevolutionHub' };

export default function CartPage() {
  const lines = demoCart
    .map((l) => ({ p: products.find((x) => x.slug === l.slug)!, qty: l.qty }))
    .filter((l) => l.p);
  const subtotal = lines.reduce((s, l) => s + l.p.price * l.qty, 0);
  const fees = 0;
  const total = subtotal + fees;

  return (
    <SiteChrome loader={false}>
      <section className="rh-pagehead">
        <div className="rh-container">
          <div className="rh-breadcrumb"><a href="/">RH</a> <span>/</span> <span className="tech-accent">PANIER</span></div>
          <span className="kicker" style={{ marginTop: 16, display: 'inline-flex' }}>Sas de commande</span>
          <h1>Ton panier</h1>
        </div>
      </section>

      <section className="rh-section" style={{ paddingTop: 0 }}>
        <div className="rh-container">
          <div className="rh-cart">
            <div className="rh-panel" data-cart-lines>
              {lines.map((l) => (
                <div className="rh-cart-line" key={l.p.slug} data-price={l.p.price * l.qty} data-name={l.p.name}>
                  <img src={l.p.image} alt={l.p.name} width={64} height={80} />
                  <div>
                    <h4>{l.p.name}{l.p.variant ? ` · ${l.p.variant}` : ''}</h4>
                    <div className="meta">{l.p.dossier} · {l.p.duration} · {l.p.delivery}</div>
                    <button className="rh-remove" data-remove type="button"><IconClose width={12} height={12} /> Retirer</button>
                  </div>
                  <div className="price">{euro(l.p.price * l.qty)}</div>
                </div>
              ))}
              <div style={{ marginTop: 16 }} data-cart-continue>
                <a className="rh-link" href="/shop">Continuer mes achats <IconArrow width={16} height={16} /></a>
              </div>
            </div>

            <aside className="rh-summary">
              <h3 style={{ fontSize: 16, textTransform: 'uppercase', marginBottom: 12 }}>Récapitulatif</h3>
              <div className="rh-summary-row"><span style={{ color: 'var(--text-dim)' }}>Sous-total</span><span className="mono" data-cart-subtotal>{euro(subtotal)}</span></div>
              <div className="rh-summary-row"><span style={{ color: 'var(--text-dim)' }}>Livraison numérique</span><span className="mono" style={{ color: 'var(--verified)' }}>Incluse</span></div>
              <div className="rh-summary-row total"><span>Total</span><span data-cart-total>{euro(total)}</span></div>
              <a className="rh-btn rh-btn-primary rh-magnetic" data-magnetic="0.2" href="/checkout" style={{ width: '100%', marginTop: 16 }}>
                Passer au paiement <IconArrow width={16} height={16} />
              </a>
              <p className="rh-secure-note" style={{ marginTop: 14, justifyContent: 'center' }}><IconShield width={14} height={14} /> Paiement chiffré · aucune donnée carte stockée</p>
            </aside>
          </div>
        </div>
      </section>
    </SiteChrome>
  );
}
