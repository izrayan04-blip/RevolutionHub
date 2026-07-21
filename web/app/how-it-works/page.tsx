import type { Metadata } from 'next';
import SiteChrome from '@/components/Chrome';
import { steps, faqs } from '@/lib/content';
import { IconSearch, IconShield, IconBolt, IconHeadset, IconArrow } from '@/components/icons';

export const metadata: Metadata = { title: 'Comment ça marche — RevolutionHub' };

const STEP_ICON: Record<string, JSX.Element> = {
  search: <IconSearch />, shield: <IconShield />, bolt: <IconBolt />, headset: <IconHeadset />,
};

export default function HowItWorksPage() {
  return (
    <SiteChrome loader={false}>
      <section className="rh-pagehead">
        <div className="rh-container">
          <div className="rh-breadcrumb"><a href="/">RH</a> <span>/</span> <span className="tech-accent">PROTOCOLE</span></div>
          <span className="kicker" style={{ marginTop: 16, display: 'inline-flex' }}>Comment ça marche</span>
          <h1>Quatre étapes, zéro friction</h1>
          <p>De la recherche à l’activation, RevolutionHub est pensé pour l’achat rapide et sûr. Voici le protocole complet.</p>
        </div>
      </section>

      <section className="rh-section" style={{ paddingTop: 0 }}>
        <div className="rh-container">
          <div className="rh-steps">
            {steps.map((s) => (
              <div key={s.n} className="rh-step" data-accent={['cyan', 'blue', 'violet', 'magenta'][Number(s.n) - 1] ?? 'cyan'}>
                <div className="rh-step-top">
                  <span className="rh-step-n">{s.n}</span>
                  <span className="rh-step-ico">{STEP_ICON[s.icon] ?? <IconBolt />}</span>
                </div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <span className="rh-step-code">PROC · {s.code}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="rh-section" style={{ paddingTop: 0 }}>
        <div className="rh-container">
          <div className="rh-section-head">
            <div><span className="kicker">Questions fréquentes</span><h2>FAQ</h2></div>
            <a className="rh-link" href="/support">Contacter le support <IconArrow width={16} height={16} /></a>
          </div>
          <div className="rh-faq">
            {faqs.map((f, i) => (
              <details key={f.q} open={i === 0}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </SiteChrome>
  );
}
