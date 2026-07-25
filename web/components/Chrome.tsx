import { products, platform, PROMISE, discoveries, discoveryTags, allDiscoveries } from '@/lib/catalog';
import Logo from './Logo';
import HomeInteractions from './HomeInteractions';
import { IconSearch, IconCart, IconUser, IconMenu, IconClose, IconShield, CategoryIcon } from './icons';

export function Backdrop() {
  return (
    <div className="rh-backdrop" aria-hidden="true">
      <canvas className="rh-gl" />
      <div className="rh-grid-layer" />
      <canvas className="rh-net" />
      <div className="rh-scanbeam" />
      <div className="rh-scanlines" />
      <div className="rh-vignette" />
    </div>
  );
}

export function PageTransition() {
  return (
    <div className="rh-transition" data-transition aria-hidden="true">
      <div className="rh-transition-bar"><i /></div>
      <div className="rh-transition-label">TRANSFERT DE SESSION · <b>CANAL SÉCURISÉ</b></div>
    </div>
  );
}

export function FullMenu() {
  const links = [
    { href: '/discovery', label: 'Découvrir' },
    { href: '/alternatives', label: 'Alternatives' },
    { href: '/free-platforms', label: 'Plateformes gratuites' },
    { href: '/community', label: 'Communauté' },
    { href: '/how-it-works', label: 'Comment ça marche' },
    { href: '/shop', label: 'Shop' },
  ];
  return (
    <div className="rh-menu" data-menu role="dialog" aria-modal="true" aria-label="Menu principal">
      <div className="rh-menu-head">
        <a className="rh-brand" href="/"><Logo className="rh-logo" /><span className="rh-name">Revolution<b>Hub</b></span></a>
        <button className="rh-icon-btn" data-close-menu type="button" aria-label="Fermer le menu"><IconClose /></button>
      </div>
      <div className="rh-menu-body">
        <nav className="rh-menu-links" aria-label="Navigation">
          {links.map((l, i) => (
            <a key={l.href} className="rh-menu-link" href={l.href}>
              <span className="idx">0{i + 1}</span>{l.label}
            </a>
          ))}
        </nav>
        <div className="rh-menu-aside">
          <div>
            <div className="tech" style={{ marginBottom: 12 }}>{'// familles du hub'}</div>
            <div className="rh-menu-sectors">
              {discoveries.map((f) => (
                <a key={f.id} className="rh-menu-sector" href={f.id === 'free' ? '/free-platforms' : '/alternatives'} data-accent={f.accent}>
                  <span className="d" /><CategoryIcon name={f.icon} width={16} height={16} /> {f.label}
                </a>
              ))}
            </div>
            <div className="tech" style={{ margin: '18px 0 12px' }}>{'// besoins couverts'}</div>
            <div className="rh-menu-sectors">
              {discoveryTags.map((t) => (
                <a key={t} className="rh-menu-sector" href={`/discovery?tag=${encodeURIComponent(t)}`} data-accent="cyan">
                  <span className="d" /> {t}
                </a>
              ))}
            </div>
          </div>
          <div className="rh-menu-status">
            <div className="row"><span>Découvertes publiées</span><b>{platform.published}</b></div>
            <div className="row"><span>Familles</span><span>{platform.families}</span></div>
            <div className="row"><span>Contributeurs</span><span>{platform.contributors}</span></div>
            <div className="row"><span>Publication</span><span>après vérification</span></div>
          </div>
        </div>
      </div>
      <div className="rh-menu-foot"><span>{PROMISE}</span><span>{platform.station}</span></div>
    </div>
  );
}

/**
 * Séquence d'entrée — volontairement NON bloquante :
 * panneau ancré, sans capture du pointeur, le contenu reste lisible et
 * scrollable derrière. Court, skippable, une fois par session,
 * supprimé si `prefers-reduced-motion`.
 */
export function Loader() {
  return (
    <div className="rh-loader" aria-hidden="true">
      <div className="rh-loader-card">
        <div className="rh-loader-head">
          <span className="rh-loader-logo"><Logo size={26} /></span>
          <span className="rh-loader-title">{platform.station}</span>
          <span className="rh-dot" />
        </div>
        <div className="rh-loader-log">
          <div>&gt; connexion au réseau communautaire…</div>
          <div>&gt; index des découvertes <span className="ok">[ OK ]</span></div>
          <div>&gt; sources officielles <span className="lock">:: VÉRIFIÉES</span></div>
        </div>
        <div className="rh-loader-bar"><i /></div>
        <div className="rh-loader-skip"><button type="button">Masquer</button></div>
      </div>
    </div>
  );
}

export function Marquee() {
  const items = [
    PROMISE,
    `${platform.published} DÉCOUVERTES PUBLIÉES`,
    `${platform.families} FAMILLES : GRATUIT · ALTERNATIVES`,
    `${platform.contributors} CONTRIBUTEURS`,
    'SOURCE OFFICIELLE POUR CHAQUE FICHE',
    'MODÉRATION AVANT PUBLICATION',
  ];
  const line = [...items, ...items, ...items];
  return (
    <div className="rh-marquee" aria-hidden="true">
      <div className="rh-marquee-track">
        {[...line, ...line].map((t, i) => (
          <span key={i}><b>◆</b> {t}</span>
        ))}
      </div>
    </div>
  );
}

export function Header() {
  return (
    <header className="rh-header">
      <div className="rh-container">
        <a className="rh-brand" href="/" aria-label="RevolutionHub, accueil">
          <Logo className="rh-logo" />
          <span className="rh-name">Revolution<b>Hub</b></span>
        </a>
        <nav className="rh-nav" aria-label="Navigation principale">
          <a href="/discovery">Découvrir</a>
          <a href="/alternatives">Alternatives</a>
          <a href="/free-platforms">Plateformes gratuites</a>
          <a href="/community">Communauté</a>
          <a className="rh-nav-secondary" href="/shop">Shop</a>
        </nav>
        <div className="rh-header-tools">
          <button className="rh-cmdk" data-open-palette type="button" aria-label="Ouvrir la recherche">
            <IconSearch width={15} height={15} />
            <span className="rh-cmdk-label">RECHERCHER</span>
            <kbd>⌘K</kbd>
          </button>
          <button className="rh-btn rh-btn-share" data-open-submit type="button">
            <span className="rh-share-label">Partager un bon plan</span>
            <span className="rh-share-short" aria-hidden="true">Partager</span>
          </button>
          <button className="rh-icon-btn rh-sound-btn" data-sound type="button" aria-pressed="false" aria-label="Activer la musique d’ambiance" title="Musique d’ambiance">
            <span className="rh-eq" aria-hidden="true"><i /><i /><i /><i /></span>
          </button>
          <a className="rh-icon-btn" href="/account" aria-label="Mon compte"><IconUser /></a>
          <a className="rh-icon-btn" href="/cart" aria-label="Panier">
            <IconCart />
            <span className="rh-cart-count" data-cart-count>0</span>
          </a>
          <button className="rh-icon-btn rh-menu-btn" data-open-menu type="button" aria-label="Ouvrir le menu"><IconMenu /></button>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="rh-footer" id="footer">
      <div className="rh-container">
        <div className="rh-footer-grid">
          <div>
            <a className="rh-brand" href="/" style={{ marginBottom: 16 }}>
              <Logo className="rh-logo" />
              <span className="rh-name">Revolution<b>Hub</b></span>
            </a>
            <p style={{ color: 'var(--text-dim)', fontSize: 14, maxWidth: '34ch' }}>{PROMISE}</p>
            <p className="rh-demo-note" style={{ marginTop: 16 }}>Démonstration — contenu et catalogue illustratifs.</p>
          </div>
          <div>
            <h5>Découvrir</h5>
            <ul>
              <li><a href="/discovery">Discovery Hub</a></li>
              <li><a href="/alternatives">Alternatives</a></li>
              <li><a href="/free-platforms">Plateformes gratuites</a></li>
            </ul>
          </div>
          <div>
            <h5>Communauté</h5>
            <ul>
              <li><a href="/community">Le réseau</a></li>
              <li><a href="/community#protocole">Protocole de vérification</a></li>
              <li><a href="/account">Mes contributions</a></li>
            </ul>
          </div>
          <div>
            <h5>Contribuer</h5>
            <ul>
              <li><a href="/community#contribuer">Partager un bon plan</a></li>
              <li><a href="/how-it-works">Comment ça marche</a></li>
              <li><a href="/support">Signaler un contenu</a></li>
            </ul>
          </div>
          <div>
            <h5>Shop</h5>
            <ul>
              <li><a href="/shop">Catalogue</a></li>
              <li><a href="/cart">Panier</a></li>
              <li><a href="/support">Support commande</a></li>
            </ul>
          </div>
          <div>
            <h5>Aide &amp; légal</h5>
            <ul>
              <li><a href="/support">Support</a></li>
              <li><a href="/legal/terms">Conditions</a></li>
              <li><a href="/legal/privacy">Confidentialité</a></li>
              <li><a href="/legal/refund">Remboursement</a></li>
            </ul>
          </div>
        </div>
        <div className="rh-footer-bottom">
          <span>© {new Date().getFullYear()} RevolutionHub — field station fictif, sans affiliation réelle.</span>
          <span>tty/0 :: {platform.station} · {platform.published} découvertes · publication après vérification</span>
        </div>
      </div>
    </footer>
  );
}

export function Overlays() {
  return (
    <>
      <div className="rh-overlay" data-palette role="dialog" aria-modal="true" aria-label="Palette de commandes">
        <div className="rh-palette">
          <div className="rh-palette-input">
            <IconSearch />
            <input type="text" placeholder="Rechercher un dossier ou une action…" aria-label="Recherche" />
          </div>
          <div className="rh-palette-list" role="listbox" />
          <div className="rh-palette-foot">
            <span><kbd>↑</kbd><kbd>↓</kbd> naviguer</span>
            <span><kbd>enter</kbd> ouvrir</span>
            <span><kbd>esc</kbd> fermer</span>
          </div>
        </div>
      </div>
      <div className="rh-overlay" data-quickview role="dialog" aria-modal="true" aria-labelledby="rh-qv-title">
        <div className="rh-qv" data-qv-content />
      </div>

      <div className="rh-overlay" data-submit role="dialog" aria-modal="true" aria-labelledby="rh-submit-title">
        <div className="rh-submit">
          <div className="rh-submit-head">
            <div>
              <h3 id="rh-submit-title">Partager une découverte</h3>
              <span className="tech">{'// signal communautaire'}</span>
            </div>
            <button className="rh-icon-btn" data-submit-close type="button" aria-label="Fermer"><IconClose /></button>
          </div>
          <form data-submit-form noValidate>
            <div className="rh-field">
              <label htmlFor="d-name">Nom du service</label>
              <input id="d-name" name="d-name" className="rh-input" type="text" placeholder="Ex. FreeTube" required />
            </div>
            <div className="rh-field">
              <label htmlFor="d-type">Type</label>
              <select id="d-type" name="d-type" className="rh-input">
                <option>Plateforme gratuite</option>
                <option>Alternative</option>
              </select>
            </div>
            <div className="rh-field">
              <label htmlFor="d-url">Lien officiel</label>
              <input id="d-url" name="d-url" className="rh-input" type="text" inputMode="url" placeholder="https://exemple.com" required />
            </div>
            <div className="rh-field">
              <label htmlFor="d-desc">Description courte</label>
              <textarea id="d-desc" name="d-desc" className="rh-input" placeholder="À quoi ça sert, ce que ça remplace…" />
            </div>
            <div className="rh-field">
              <label htmlFor="d-author">Ton pseudo d’opérateur</label>
              <input id="d-author" name="d-author" className="rh-input" type="text" placeholder="Opérateur" />
            </div>
            <p data-submit-err aria-live="polite" />
            <button className="rh-btn rh-btn-primary rh-magnetic" data-magnetic="0.2" type="submit">Soumettre pour vérification</button>
            <p className="rh-submit-note"><IconShield width={13} height={13} /> Vérifiée par un modérateur avant publication · attribution à ton pseudo.</p>
          </form>
        </div>
      </div>
    </>
  );
}

/** Enveloppe de page : backdrop + loader + header + marquee + contenu + footer + overlays + interactions. */
export default function SiteChrome({ children, loader = true }: { children: React.ReactNode; loader?: boolean }) {
  return (
    <>
      <a href="#main" className="skip-link">Aller au contenu</a>
      <Backdrop />
      <PageTransition />
      {loader && <Loader />}
      <Header />
      <Marquee />
      <main id="main" className="rh-page">{children}</main>
      <Footer />
      <FullMenu />
      <Overlays />
      <div id="rh-yt" className="rh-yt" aria-hidden="true" />
      <HomeInteractions products={products} discoveries={allDiscoveries} />
    </>
  );
}
