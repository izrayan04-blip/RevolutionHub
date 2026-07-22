import { products, systemStatus, MOTTO, activeCategories } from '@/lib/catalog';
import Logo from './Logo';
import HomeInteractions from './HomeInteractions';
import { IconSearch, IconCart, IconArrow, IconUser, IconMenu, IconClose, IconShield, CategoryIcon } from './icons';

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
    { href: '/shop', label: 'Shop' },
    { href: '/discovery', label: 'Discovery Hub' },
    { href: '/how-it-works', label: 'Comment ça marche' },
    { href: '/support', label: 'Support' },
    { href: '/account', label: 'Mon compte' },
    { href: '/cart', label: 'Panier' },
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
            <div className="tech" style={{ marginBottom: 12 }}>{'// secteurs actifs'}</div>
            <div className="rh-menu-sectors">
              {activeCategories.map((c) => (
                <a key={c.id} className="rh-menu-sector" href={`/shop/${c.id}`} data-accent={c.accent}>
                  <span className="d" /><CategoryIcon name={c.icon} width={16} height={16} /> {c.label}
                </a>
              ))}
            </div>
          </div>
          <div className="rh-menu-status">
            <div className="row"><span>Statut système</span><b>{systemStatus.service}</b></div>
            <div className="row"><span>Disponibilité</span><span>{systemStatus.uptime}</span></div>
            <div className="row"><span>Livraison</span><span>{systemStatus.deliveryEta}</span></div>
            <div className="row"><span>Dernière vérif.</span><span>{systemStatus.lastCheck}</span></div>
          </div>
        </div>
      </div>
      <div className="rh-menu-foot"><span>{MOTTO}</span><span>{systemStatus.station}</span></div>
    </div>
  );
}

export function Loader() {
  return (
    <div className="rh-loader" aria-hidden="true">
      <div className="rh-scanlines" />
      <div className="rh-loader-flare" />
      <div className="rh-loader-card">
        <div className="rh-loader-logo"><Logo size={76} /></div>
        <div className="rh-loader-title">REVOLUTIONHUB · <b>{systemStatus.station}</b></div>
        <div className="rh-loader-log">
          <div>&gt; établissement du canal sécurisé…</div>
          <div>&gt; contrôle d’autorisation <span className="ok">........ OK</span></div>
          <div>&gt; synchronisation du catalogue <span className="ok">[ OK ]</span></div>
          <div>&gt; onde porteuse <span className="lock">:: VERROUILLÉE</span></div>
          <div>&gt; bienvenue, <span className="ok">OPÉRATEUR</span></div>
        </div>
        <div className="rh-loader-bar"><i /></div>
        <div className="rh-loader-meta"><span>DÉCRYPTAGE DU FLUX</span><span className="pct">000%</span></div>
        <div className="rh-loader-skip"><button type="button">Entrer ▸</button></div>
      </div>
    </div>
  );
}

export function Marquee() {
  const items = [MOTTO, 'LIVRAISON 30 MIN–24 H', 'SUPPORT HUMAIN 7J/7', 'GARANTIE REMPLACEMENT', `${products.length} DOSSIERS ACTIFS`, systemStatus.service];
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
          <a href="/shop">Shop</a>
          <a href="/discovery">Discovery Hub</a>
          <a href="/how-it-works">Comment ça marche</a>
          <a href="/support">Support</a>
        </nav>
        <div className="rh-header-tools">
          <button className="rh-cmdk" data-open-palette type="button" aria-label="Ouvrir la palette de commandes">
            <IconSearch width={15} height={15} />
            <span className="rh-cmdk-label">RECHERCHER</span>
            <kbd>⌘K</kbd>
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
            <p style={{ color: 'var(--text-dim)', fontSize: 14, maxWidth: '34ch' }}>{MOTTO}. Le field station de tes accès digitaux.</p>
            <p className="rh-demo-note" style={{ marginTop: 16 }}>Démonstration — données et prix illustratifs.</p>
          </div>
          <div>
            <h5>Shop</h5>
            <ul>
              <li><a href="/shop/streaming">Streaming</a></li>
              <li><a href="/shop/sport">Sport</a></li>
              <li><a href="/shop/musique">Musique</a></li>
              <li><a href="/shop/gaming">Gaming</a></li>
            </ul>
          </div>
          <div>
            <h5>Découvrir</h5>
            <ul>
              <li><a href="/discovery">Discovery Hub</a></li>
              <li><a href="/discovery">Plateformes gratuites</a></li>
              <li><a href="/discovery">Alternatives</a></li>
            </ul>
          </div>
          <div>
            <h5>Aide</h5>
            <ul>
              <li><a href="/how-it-works">Comment ça marche</a></li>
              <li><a href="/support">Support</a></li>
              <li><a href="/account">Mon compte</a></li>
              <li><a href="/legal/terms">Conditions</a></li>
              <li><a href="/legal/privacy">Confidentialité</a></li>
            </ul>
          </div>
        </div>
        <div className="rh-footer-bottom">
          <span>© {new Date().getFullYear()} RevolutionHub — field station fictif, sans affiliation réelle.</span>
          <span>tty/0 :: {systemStatus.station} · uptime {systemStatus.uptime} · {systemStatus.lastCheck}</span>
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
      <HomeInteractions products={products} />
    </>
  );
}
