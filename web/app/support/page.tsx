import type { Metadata } from 'next';
import SiteChrome from '@/components/Chrome';
import { supportChannels, faqs } from '@/lib/content';
import { platform } from '@/lib/catalog';
import { IconHeadset, IconMail, IconArrow, CategoryIcon } from '@/components/icons';

export const metadata: Metadata = { title: 'Support — RevolutionHub' };

const CH_ICON: Record<string, JSX.Element> = {
  headset: <IconHeadset />, mail: <IconMail />, grid: <CategoryIcon name="grid" />, spark: <CategoryIcon name="spark" />,
};

export default function SupportPage() {
  return (
    <SiteChrome loader={false}>
      <section className="rh-pagehead">
        <div className="rh-container">
          <div className="rh-breadcrumb"><a href="/">RH</a> <span>/</span> <span className="tech-accent">SUPPORT</span></div>
          <span className="kicker" style={{ marginTop: 16, display: 'inline-flex' }}>Centre de contrôle</span>
          <h1>On est là, 7j/7</h1>
          <p>
            Signaler un contenu, comprendre la modération, suivre une contribution ou régler un souci de commande :
            choisis ton canal.
          </p>
          <div className="rh-filters" role="navigation" aria-label="Type de demande" style={{ marginTop: 20 }}>
            <span className="rh-filter-label">Besoin ::</span>
            <a className="rh-filter" href="/community#protocole">Signaler / modération</a>
            <a className="rh-filter" href="/community#contribuer">Ma contribution</a>
            <a className="rh-filter" href="/account">Mon compte</a>
            <a className="rh-filter" href="/shop">Ma commande</a>
          </div>
          <div className="rh-status" style={{ marginTop: 18 }}>
            <span className="rh-dot" /> {platform.station} · publication après vérification · livraison shop {platform.shopDeliveryEta}
          </div>
        </div>
      </section>

      <section className="rh-section" style={{ paddingTop: 0 }}>
        <div className="rh-container">
          <div className="rh-channels">
            {supportChannels.map((c) => (
              <div key={c.label} className="rh-channel" data-accent={c.accent}>
                <span className="ico">{CH_ICON[c.icon] ?? <IconHeadset />}</span>
                <h3>{c.label}</h3>
                <p>{c.desc}</p>
                <a href="#">{c.cta} <IconArrow width={14} height={14} /></a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="rh-section" style={{ paddingTop: 0 }}>
        <div className="rh-container">
          <div className="rh-section-head"><div><span className="kicker">Avant de nous écrire</span><h2>Réponses rapides</h2></div></div>
          <div className="rh-faq">
            {faqs.slice(0, 4).map((f, i) => (
              <details key={f.q} open={i === 0}><summary>{f.q}</summary><p>{f.a}</p></details>
            ))}
          </div>
        </div>
      </section>
    </SiteChrome>
  );
}
