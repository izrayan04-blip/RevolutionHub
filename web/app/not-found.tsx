import SiteChrome from '@/components/Chrome';
import { IconArrow } from '@/components/icons';

export default function NotFound() {
  return (
    <SiteChrome loader={false}>
      <section className="rh-container" style={{ padding: '120px 0', textAlign: 'center' }}>
        <p className="tech tech-accent">ERREUR 404 · SIGNAL PERDU</p>
        <h1 style={{ fontSize: 'clamp(36px,8vw,72px)', textTransform: 'uppercase', margin: '16px 0' }}>Dossier introuvable</h1>
        <p style={{ color: 'var(--text-dim)', maxWidth: '46ch', margin: '0 auto 28px' }}>
          Ce dossier n’existe pas ou a été archivé. Retour au terminal principal.
        </p>
        <a className="rh-btn rh-btn-primary rh-magnetic" data-magnetic="0.2" href="/">Retour à l’accueil <IconArrow width={16} height={16} /></a>
      </section>
    </SiteChrome>
  );
}
