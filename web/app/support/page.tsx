import type { Metadata } from 'next';
import SiteChrome from '@/components/Chrome';
import { supportChannels, faqs } from '@/lib/content';
import { systemStatus } from '@/lib/catalog';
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
          <p>Une question, un accès à remplacer, un doute avant d’acheter ? Choisis ton canal — réponse humaine en moins de deux heures en moyenne.</p>
          <div className="rh-status" style={{ marginTop: 18 }}>
            <span className="rh-dot" /> {systemStatus.service} · uptime {systemStatus.uptime} · vérifié {systemStatus.lastCheck}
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
