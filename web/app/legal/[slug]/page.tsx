import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import SiteChrome from '@/components/Chrome';
import { legalDocs, legalDoc } from '@/lib/content';

export function generateStaticParams() {
  return legalDocs.map((d) => ({ slug: d.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const d = legalDoc(params.slug);
  return { title: d ? `${d.title} — RevolutionHub` : 'Légal — RevolutionHub' };
}

export default function LegalPage({ params }: { params: { slug: string } }) {
  const doc = legalDoc(params.slug);
  if (!doc) notFound();

  return (
    <SiteChrome loader={false}>
      <section className="rh-pagehead">
        <div className="rh-container">
          <div className="rh-breadcrumb"><a href="/">RH</a> <span>/</span> <span className="tech-accent">LÉGAL · {doc.code}</span></div>
          <span className="kicker" style={{ marginTop: 16, display: 'inline-flex' }}>Mis à jour {doc.updated}</span>
          <h1>{doc.title}</h1>
          <p className="rh-demo-note">Modèle de démonstration — à valider par un juriste avant mise en production.</p>
        </div>
      </section>

      <section className="rh-section" style={{ paddingTop: 0 }}>
        <div className="rh-container">
          <div className="rh-legal">
            <nav className="rh-legal-nav" aria-label="Documents légaux">
              {legalDocs.map((d) => (
                <a key={d.slug} className={d.slug === doc.slug ? 'active' : ''} href={`/legal/${d.slug}`} aria-current={d.slug === doc.slug ? 'page' : undefined}>
                  {d.title}
                </a>
              ))}
            </nav>
            <div className="rh-legal-body">
              <p style={{ marginBottom: 24 }}>{doc.intro}</p>
              {doc.sections.map((s) => (
                <div key={s.h}>
                  <h2>{s.h}</h2>
                  <p>{s.p}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </SiteChrome>
  );
}
