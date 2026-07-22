// Génère un preview HTML autonome multi-pages (mêmes CSS/JS/données que Next).
// Pages : index (accueil), shop, discovery, product (échantillon).
//   node scripts/build-preview.mjs
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  categories, activeCategories, popularProducts, offerProducts, discoveries,
  systemStatus, products, MOTTO, productsByCategory,
} from '../lib/catalog.js';
import { steps, faqs, supportChannels, legalDocs, demoOrders, demoShares, demoCart } from '../lib/content.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const web = resolve(__dirname, '..');
const outDir = resolve(web, '..', 'preview');
const css = await readFile(resolve(web, 'app/globals.css'), 'utf8');
const js = await readFile(resolve(web, 'lib/interactions.js'), 'utf8');

const euro = (n) => n.toFixed(2).replace('.', ',') + ' €';
const accentOf = (c) => ({ streaming: 'cyan', sport: 'blue', musique: 'violet', social: 'magenta', gaming: 'indigo' }[c] || 'cyan');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const IMG = (p) => `../web/public/products/${p.slug}.webp`;

const I = {
  search: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.2-3.2"/></svg>',
  cart: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h2l2.4 12.3a1 1 0 0 0 1 .7h8.7a1 1 0 0 0 1-.8L21 8H6"/><circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/></svg>',
  arrow: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>',
  check: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
  bolt: '<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z"/></svg>',
  eye: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>',
  shield: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 5 6v6c0 4 3 7 7 9 4-2 7-5 7-9V6l-7-3Z"/><path d="m9 12 2 2 4-4"/></svg>',
  headset: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13a8 8 0 0 1 16 0"/><rect x="2.5" y="13" width="4" height="7" rx="1.5"/><rect x="17.5" y="13" width="4" height="7" rx="1.5"/><path d="M20 20a3 3 0 0 1-3 3h-3"/></svg>',
  mail: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  lock: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
  user: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',
  menu: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M3 12h18M3 18h18"/></svg>',
  close: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
};
const stepIco = { search: I.search, shield: I.shield, bolt: I.bolt, headset: I.headset };
const catIco = {
  play: '<path d="M8 5v14l11-7L8 5Z"/>', trophy: '<path d="M7 4h10v4a5 5 0 0 1-10 0V4Z"/><path d="M7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3M9 16h6M8 20h8M12 13v3"/>',
  wave: '<path d="M3 12h2l2-6 3 14 3-16 3 12 2-4h3"/>', spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/>',
  pad: '<rect x="3" y="8" width="18" height="9" rx="4"/><path d="M8 12v-1M6.5 12.5h3M15 12h.01M18 13h.01"/>', pen: '<path d="M4 20h4L20 8l-4-4L4 16v4Z"/><path d="m14 6 4 4"/>',
  grid: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
  chip: '<rect x="7" y="7" width="10" height="10" rx="2"/><path d="M9 3v2M15 3v2M9 19v2M15 19v2M3 9h2M3 15h2M19 9h2M19 15h2"/>',
  gift: '<rect x="4" y="9" width="16" height="11" rx="1.5"/><path d="M4 13h16M12 9v11M12 9S9 4 6.5 5.5 8 9 12 9ZM12 9s3-5 5.5-3.5S16 9 12 9Z"/>', switch: '<path d="M4 8h13l-3-3M20 16H7l3 3"/>',
};
const catSvg = (n) => `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${catIco[n] || catIco.play}</svg>`;
const chIco = (n) => ({ headset: I.headset, mail: I.mail }[n]) || catSvg(n);
const logo = (size = 36) => `<svg width="${size}" height="${size}" viewBox="0 0 48 48" fill="none"><defs><linearGradient id="g${size}" x1="6" y1="6" x2="42" y2="42" gradientUnits="userSpaceOnUse"><stop stop-color="#00E0FF"/><stop offset="0.55" stop-color="#3882F6"/><stop offset="1" stop-color="#8B5CF6"/></linearGradient></defs><circle cx="24" cy="24" r="21" stroke="url(#g${size})" stroke-width="1.5" opacity="0.5"/><circle cx="24" cy="24" r="15.5" stroke="url(#g${size})" stroke-width="2"/><circle cx="45" cy="24" r="2.4" fill="#00E0FF"/><circle cx="24" cy="3" r="1.8" fill="#8B5CF6"/><path d="M17 16.5h4.7c2.9 0 4.8 1.6 4.8 4.1 0 1.8-1 3.1-2.6 3.7l3 6.7h-3.3l-2.6-6.1H20v6.1h-3V16.5Zm3 6.2h1.6c1.3 0 2.1-.7 2.1-1.9s-.8-1.8-2.1-1.8H20v3.7Z" fill="url(#g${size})"/><path d="M27.6 16.5h2.9v5.9h.2l3.4-5.9h.3v15.2h-3v-5.8h-.2l-3.6 5.8h-.2V16.5Z" fill="#E6EDF3" opacity="0.9"/></svg>`;

const card = (p) => `
  <article class="rh-card" data-accent="${accentOf(p.category)}" data-tilt="4">
    <a class="rh-card-media" href="/product/${p.slug}" aria-label="${esc(p.name)} — voir le dossier">
      <img src="${IMG(p)}" alt="${esc(p.name + ' ' + p.variant)}" width="480" height="600" loading="lazy">
      <div class="rh-card-scrim"></div><div class="rh-card-glow"></div><div class="rh-card-scan"></div>
    </a>
    <div class="rh-card-top" style="pointer-events:none"><span class="rh-card-dossier">${p.dossier}</span>${p.badges.length ? `<span class="rh-card-badges">${p.badges.map((b) => `<span class="rh-badge rh-badge-${b}">${b}</span>`).join('')}</span>` : ''}</div>
    <div class="rh-card-bottom">
      <div class="rh-card-feats">${(p.features || []).map((f) => `<span class="rh-feat">${esc(f)}</span>`).join('')}</div>
      <div class="rh-card-row">
        <div class="rh-card-price"><span class="now">${euro(p.price)}${p.oldPrice ? `<span class="was">${euro(p.oldPrice)}</span>` : ''}</span><span class="sub">${I.bolt} ${esc(p.delivery)}</span></div>
        <div class="rh-card-actions">
          <button class="rh-eye" data-qv="${p.slug}" type="button" aria-label="Aperçu de ${esc(p.name)}">${I.eye}</button>
          <button class="rh-add rh-magnetic" data-add="${p.slug}" data-magnetic="0.25" type="button">Ajouter</button>
        </div>
      </div>
    </div>
  </article>`;

const catTile = (c) => {
  const tag = c.soon ? 'div' : 'a';
  const href = c.soon ? '' : ` href="/shop/${c.id}"`;
  return `<${tag} class="rh-cat${c.soon ? ' soon' : ''}" data-accent="${c.accent}"${href}${c.soon ? ' aria-disabled="true"' : ''}>
    <div class="rh-cat-top"><div class="rh-cat-ico">${catSvg(c.icon)}</div>${c.soon ? '<span class="rh-cat-soon-tag">Classifié</span>' : `<span class="rh-cat-code">SEC-${c.code}</span>`}</div>
    <h3>${esc(c.label)}</h3><p>${esc(c.blurb)}</p>
    <div class="rh-cat-count">${c.soon ? '// en préparation' : `<span style="display:inline-flex;align-items:center;gap:6px">${c.count} dossiers ${I.arrow}</span>`}</div>
  </${tag}>`;
};

const terminal = (t) => `
  <div class="rh-terminal" data-accent="${t.accent}">
    <div class="rh-terminal-head"><div class="rh-terminal-ico">${catSvg(t.icon)}</div><h3>${esc(t.label)}</h3><span class="rh-terminal-code tech">${t.code}</span></div>
    <p>${esc(t.blurb)}</p>
    ${t.items.map((it) => `<div class="rh-signal"><div><div class="s-name"><a href="${it.url}" target="_blank" rel="noopener noreferrer">${esc(it.name)} ↗</a></div><div class="s-desc">${esc(it.desc)}</div>${it.replaces ? `<div class="s-replaces">Remplace : ${esc(it.replaces)}</div>` : ''}<div class="s-author">Partagé par <a href="/account">${esc(it.author)}</a></div><div class="rh-verified-line">${I.check} VÉRIFIÉ · source officielle</div></div><span class="s-tag">${esc(it.tag)}</span></div>`).join('')}
    <div style="margin-top:20px"><button class="rh-link" data-open-submit type="button" style="background:transparent;border:0;padding:0;cursor:pointer">Partager une découverte ${I.arrow}</button></div>
  </div>`;

const trust = [
  [I.bolt, 'Livraison rapide', 'La plupart des accès livrés en 30 min à 24 h après confirmation.'],
  [I.shield, 'Garantie remplacement', 'Un souci sur un accès ? Remplacement pendant toute la durée.'],
  [I.check, 'Conditions claires', 'Nature de l’accès, durée, compatibilité et restrictions affichées.'],
  [I.headset, 'Support humain 7j/7', 'Une équipe joignable, réponse en moins de deux heures en moyenne.'],
];
const marqItems = [MOTTO, 'LIVRAISON 30 MIN–24 H', 'SUPPORT HUMAIN 7J/7', 'GARANTIE REMPLACEMENT', `${products.length} DOSSIERS ACTIFS`, systemStatus.service];
const marq = [...marqItems, ...marqItems, ...marqItems, ...marqItems, ...marqItems, ...marqItems].map((t) => `<span><b>◆</b> ${esc(t)}</span>`).join('');

/* ---------- pages (contenu de <main>) ---------- */
function renderHome() {
  return `
  <section class="rh-hero"><div class="rh-container rh-hero-inner">
    <span class="rh-eyebrow"><span class="rh-dot"></span> ${esc(systemStatus.station)} · ${esc(systemStatus.service)}</span>
    <h1>Tes plateformes préférées.<br><span class="grad">À des tarifs révolutionnaires<span class="flick">.</span></span></h1>
    <p class="rh-hero-sub">${esc(MOTTO)}. Accède à une sélection d’outils, services et abonnements digitaux — conditions claires, livraison rapide, accompagnement humain.</p>
    <div class="rh-search" data-search>
      <label class="sr-only" for="rh-q">Rechercher un service ou une plateforme</label>
      <div class="rh-search-shell">${I.search}<input id="rh-q" type="search" autocomplete="off" placeholder="Rechercher Netflix, Spotify, PS Plus, une catégorie…"><a class="rh-btn rh-btn-primary rh-magnetic" data-magnetic="0.2" href="/shop">Explorer le shop ${I.arrow}</a><span class="rh-search-scan"></span></div>
      <div class="rh-suggests" role="listbox" aria-label="Suggestions"></div>
      <div class="rh-quick-chips"><span class="tech">// accès rapide</span>${['Netflix', 'Spotify', 'PlayStation', 'Sport', 'Musique'].map((c) => `<button class="rh-chip" data-chip="${c}" type="button">${c}</button>`).join('')}</div>
    </div>
    <div class="rh-hero-cta"><a class="rh-btn rh-btn-ghost" href="#offers">Voir les offres du moment</a><a class="rh-btn rh-btn-ghost" href="#discovery">Discovery Hub</a></div>
    <div class="rh-hero-stats">
      <div class="rh-stat"><span class="v">${products.length}+</span><span class="l">Dossiers actifs</span></div>
      <div class="rh-stat"><span class="v">${esc(systemStatus.deliveryEta)}</span><span class="l">Livraison estimée</span></div>
      <div class="rh-stat"><span class="v">${esc(systemStatus.uptime)}</span><span class="l">Disponibilité</span></div>
      <div class="rh-stat"><span class="v">${systemStatus.online.toLocaleString('fr-FR')}</span><span class="l">Opérateurs en ligne</span></div>
    </div>
  </div></section>
  <section class="rh-section" id="categories"><div class="rh-container">
    <div class="rh-section-head"><div><span class="kicker">Secteurs</span><h2>Explore par catégorie</h2><p>Cinq secteurs actifs, d’autres en préparation. Chaque dossier affiche ses conditions.</p></div><a class="rh-link" href="/shop">Tout le shop ${I.arrow}</a></div>
    <div class="rh-cats">${categories.map(catTile).join('')}</div>
  </div></section>
  <section class="rh-section" id="popular"><div class="rh-container">
    <div class="rh-section-head"><div><span class="kicker">Les plus demandés</span><h2>Nos meilleures offres</h2><p>Survole une tuile pour l’aperçu, ou ajoute directement au panier.</p></div><a class="rh-link" href="/shop">Voir tout ${I.arrow}</a></div>
    <div class="rh-grid">${popularProducts.map(card).join('')}</div>
  </div></section>
  <section class="rh-section" id="offers"><div class="rh-container">
    <div class="rh-section-head"><div><span class="kicker" style="color:var(--warning)">Fenêtre limitée</span><h2>Offres du moment</h2><p>Sélection à prix réduit. Prix et disponibilités affichés en clair.</p></div><a class="rh-link" href="/shop">Toutes les offres ${I.arrow}</a></div>
    <div class="rh-offers-marquee" role="region" aria-label="Offres du moment, défilement automatique"><div class="rh-offers-track">${offerProducts.map(card).join('')}${offerProducts.map((p) => card(p).replace('<article class="rh-card"', '<article aria-hidden="true" class="rh-card"')).join('')}</div></div>
  </div></section>
  <section class="rh-section" id="discovery"><div class="rh-container">
    <div class="rh-section-head"><div><span class="kicker" style="color:var(--violet)">Communauté</span><h2>Discovery Hub</h2><p>Deux terminaux : plateformes réellement gratuites et alternatives crédibles. Chaque signal est modéré et vérifié.</p></div><a class="rh-link" href="/discovery">Ouvrir le hub ${I.arrow}</a></div>
    <div class="rh-discovery">${discoveries.map(terminal).join('')}</div>
  </div></section>
  <section class="rh-section" id="how"><div class="rh-container">
    <div class="rh-section-head"><div><span class="kicker">Protocole de confiance</span><h2>Pensé pour un achat serein</h2></div></div>
    <div class="rh-trust">${trust.map(([ico, h, p]) => `<div class="rh-trust-item"><span class="ico">${ico}</span><div><h4>${h}</h4><p>${p}</p></div></div>`).join('')}</div>
  </div></section>`;
}

function renderShop(active) {
  const list = active ? productsByCategory(active) : products;
  const current = active ? activeCategories.find((c) => c.id === active) : null;
  return `
  <section class="rh-shop-head"><div class="rh-container">
    <div class="rh-breadcrumb"><a href="/">RH</a> <span>/</span> <a href="/shop">SHOP</a>${current ? ` <span>/</span> <span class="tech-accent">${esc(current.label.toUpperCase())}</span>` : ''}</div>
    <div class="rh-section-head" style="margin-top:16px;margin-bottom:8px"><div>
      <span class="kicker">${current ? `SEC-${current.code}` : 'Catalogue complet'}</span>
      <h2>${current ? esc(current.label) : 'Tout le shop'}</h2>
      <p>${current ? esc(current.blurb) : 'Tous les dossiers d’accès, toutes catégories confondues.'} ${list.length} résultats.</p>
    </div><a class="rh-link" href="/#discovery">Discovery Hub ${I.arrow}</a></div>
    <div class="rh-filters" role="navigation" aria-label="Filtrer par catégorie">
      <span class="rh-filter-label">Secteur ::</span>
      <a class="rh-filter${!active ? ' active' : ''}" href="/shop"${!active ? ' aria-current="page"' : ''}>Tous</a>
      ${activeCategories.map((c) => `<a class="rh-filter${active === c.id ? ' active' : ''}" href="/shop/${c.id}" data-accent="${c.accent}"${active === c.id ? ' aria-current="page"' : ''}>${esc(c.label)}</a>`).join('')}
    </div>
  </div></section>
  <section class="rh-section" style="padding-top:0"><div class="rh-container">
    <div class="rh-grid">${list.map(card).join('')}</div>
  </div></section>`;
}

function renderDiscovery() {
  return `
  <section class="rh-shop-head"><div class="rh-container">
    <div class="rh-breadcrumb"><a href="/">RH</a> <span>/</span> <span class="tech-accent">DISCOVERY HUB</span></div>
    <div class="rh-section-head" style="margin-top:16px"><div>
      <span class="kicker" style="color:var(--violet)">Signaux communautaires</span><h2>Discovery Hub</h2>
      <p>Deux terminaux uniquement : plateformes réellement gratuites et alternatives crédibles. Chaque signal est modéré et vérifié avant publication.</p>
    </div><a class="rh-link" href="#submit">Partager une découverte ${I.arrow}</a></div>
  </div></section>
  <section class="rh-section" style="padding-top:0"><div class="rh-container">
    <div class="rh-discovery">${discoveries.map(terminal).join('')}</div>
    <div id="submit" class="rh-terminal hud" data-accent="cyan" style="margin-top:24px">
      <div class="rh-terminal-head"><h3>Transmettre un signal</h3></div>
      <p>Une plateforme gratuite ou une alternative à recommander ? Envoie-la : un modérateur la vérifie avant publication. Une fois publiée, elle est attribuée à ton pseudo et visible sur ton profil. Aucun contournement, aucune fraude — uniquement des accès légitimes.</p>
      <button class="rh-btn rh-btn-primary rh-magnetic" data-magnetic="0.2" data-open-submit type="button" style="margin-top:8px">Proposer une découverte ${I.arrow}</button>
    </div>
    <div class="rh-terminal" data-accent="violet" style="margin-top:24px">
      <div class="rh-terminal-head"><h3>Tes propositions</h3><span class="rh-terminal-code tech">EN VÉRIFICATION</span></div>
      <p>Les signaux que tu as soumis, en attente de validation par la modération.</p>
      <div class="rh-shares" data-pending-shares></div>
    </div>
  </div></section>`;
}

function renderProduct(p) {
  const related = productsByCategory(p.category).filter((x) => x.slug !== p.slug).slice(0, 5);
  const specs = [["Nature de l'accès", p.access], ['Durée', p.duration], ['Livraison', p.delivery], ['Compatibilité', p.platforms.join(' · ')], ['Régions', p.regions], ['Habilitation', p.clearance]];
  return `
  <section class="rh-container" style="padding-top:32px">
    <div class="rh-breadcrumb"><a href="/">RH</a> <span>/</span> <a href="/shop">SHOP</a> <span>/</span> <a href="/shop/${p.category}">${esc(p.category.toUpperCase())}</a> <span>/</span> <span class="tech-accent">${p.dossier}</span></div>
  </section>
  <section class="rh-container"><div class="rh-product" data-accent="${accentOf(p.category)}">
    <div class="rh-product-media hud-4"><span class="c c1"></span><span class="c c2"></span><span class="c c3"></span><span class="c c4"></span>
      <img src="${IMG(p)}" alt="${esc(p.name + ' ' + p.variant)}" width="640" height="800"><div class="rh-card-scrim"></div>
      <div class="rh-card-top" style="pointer-events:none"><span class="rh-card-dossier">${p.dossier}</span><span class="rh-clear">◈ ${p.clearance}</span></div>
    </div>
    <div>
      <span class="tech tech-accent">${esc(p.category)} · dossier ${p.dossier}</span>
      <h1>${esc(p.name)}${p.variant ? ` <span style="color:var(--text-dim)">· ${esc(p.variant)}</span>` : ''}</h1>
      <p style="color:var(--text-dim);font-size:17px;max-width:52ch">${esc(p.tagline)}</p>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin:18px 0">${p.features.map((f) => `<span class="rh-feat">${esc(f)}</span>`).join('')}</div>
      <div class="rh-product-price"><span class="now">${euro(p.price)}</span>${p.oldPrice ? `<span style="color:var(--text-dim);text-decoration:line-through;font-family:var(--font-mono)">${euro(p.oldPrice)}</span>` : ''}<span class="tech">/ ${p.duration.toLowerCase()}</span></div>
      <div style="display:flex;gap:12px;align-items:center;margin:8px 0 24px"><button class="rh-btn rh-btn-primary rh-magnetic" data-magnetic="0.2" data-add="${p.slug}" type="button">Ajouter au panier · ${euro(p.price)}</button><span class="rh-status"><span class="rh-dot"></span> En stock · ${esc(p.delivery)}</span></div>
      <div class="rh-qv-specs" style="grid-template-columns:1fr 1fr">${specs.map(([k, v]) => `<div class="rh-qv-spec"><div class="k">${esc(k)}</div><div class="v">${esc(v)}</div></div>`).join('')}</div>
      <p class="rh-qv-restr" style="margin-top:20px"><strong>Restrictions :</strong> ${esc(p.limitations)} Pré-requis : ${esc(p.requirements)}.</p>
      <div style="display:grid;gap:12px;margin-top:24px">
        <div class="rh-trust-item"><span class="ico">${I.bolt}</span><div><h4>Livraison</h4><p>${esc(p.delivery)} après confirmation.</p></div></div>
        <div class="rh-trust-item"><span class="ico">${I.shield}</span><div><h4>Garantie</h4><p>${esc(p.warranty)}.</p></div></div>
        <div class="rh-trust-item"><span class="ico">${I.headset}</span><div><h4>Support</h4><p>${esc(p.support)}.</p></div></div>
      </div>
      <p class="rh-verified-line" style="margin-top:18px">${I.check} VÉRIFIÉ — données de démonstration</p>
    </div>
  </div></section>
  ${related.length ? `<section class="rh-section"><div class="rh-container">
    <div class="rh-section-head"><div><span class="kicker">Même secteur</span><h2>Dossiers associés</h2></div><a class="rh-link" href="/shop/${p.category}">Tout ${esc(p.category)} ${I.arrow}</a></div>
    <div class="rh-grid">${related.map(card).join('')}</div>
  </div></section>` : ''}`;
}

function renderHowItWorks() {
  const acc = ['cyan', 'blue', 'violet', 'magenta'];
  return `
  <section class="rh-pagehead"><div class="rh-container">
    <div class="rh-breadcrumb"><a href="/">RH</a> <span>/</span> <span class="tech-accent">PROTOCOLE</span></div>
    <span class="kicker" style="margin-top:16px;display:inline-flex">Comment ça marche</span>
    <h1>Quatre étapes, zéro friction</h1>
    <p>De la recherche à l’activation, RevolutionHub est pensé pour l’achat rapide et sûr. Voici le protocole complet.</p>
  </div></section>
  <section class="rh-section" style="padding-top:0"><div class="rh-container"><div class="rh-steps">
    ${steps.map((s, i) => `<div class="rh-step" data-accent="${acc[i] || 'cyan'}"><div class="rh-step-top"><span class="rh-step-n">${s.n}</span><span class="rh-step-ico">${stepIco[s.icon] || I.bolt}</span></div><h3>${esc(s.title)}</h3><p>${esc(s.desc)}</p><span class="rh-step-code">PROC · ${s.code}</span></div>`).join('')}
  </div></div></section>
  <section class="rh-section" style="padding-top:0"><div class="rh-container">
    <div class="rh-section-head"><div><span class="kicker">Questions fréquentes</span><h2>FAQ</h2></div><a class="rh-link" href="/support">Contacter le support ${I.arrow}</a></div>
    <div class="rh-faq">${faqs.map((f, i) => `<details${i === 0 ? ' open' : ''}><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('')}</div>
  </div></section>`;
}

function renderSupport() {
  return `
  <section class="rh-pagehead"><div class="rh-container">
    <div class="rh-breadcrumb"><a href="/">RH</a> <span>/</span> <span class="tech-accent">SUPPORT</span></div>
    <span class="kicker" style="margin-top:16px;display:inline-flex">Centre de contrôle</span>
    <h1>On est là, 7j/7</h1>
    <p>Une question, un accès à remplacer, un doute avant d’acheter ? Choisis ton canal — réponse humaine en moins de deux heures en moyenne.</p>
    <div class="rh-status" style="margin-top:18px"><span class="rh-dot"></span> ${esc(systemStatus.service)} · uptime ${esc(systemStatus.uptime)} · vérifié ${esc(systemStatus.lastCheck)}</div>
  </div></section>
  <section class="rh-section" style="padding-top:0"><div class="rh-container"><div class="rh-channels">
    ${supportChannels.map((c) => `<div class="rh-channel" data-accent="${c.accent}"><span class="ico">${chIco(c.icon)}</span><h3>${esc(c.label)}</h3><p>${esc(c.desc)}</p><a href="#">${esc(c.cta)} ${I.arrow}</a></div>`).join('')}
  </div></div></section>
  <section class="rh-section" style="padding-top:0"><div class="rh-container">
    <div class="rh-section-head"><div><span class="kicker">Avant de nous écrire</span><h2>Réponses rapides</h2></div></div>
    <div class="rh-faq">${faqs.slice(0, 4).map((f, i) => `<details${i === 0 ? ' open' : ''}><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('')}</div>
  </div></section>`;
}

function renderAccount() {
  const active = demoOrders.filter((o) => o.status === 'Actif').length;
  const spend = demoOrders.reduce((s, o) => s + o.price, 0);
  return `
  <section class="rh-pagehead"><div class="rh-container">
    <div class="rh-breadcrumb"><a href="/">RH</a> <span>/</span> <span class="tech-accent">OPÉRATEUR</span></div>
    <span class="kicker" style="margin-top:16px;display:inline-flex">Espace opérateur</span>
    <h1>Mon compte</h1><p class="rh-demo-note">Aperçu de démonstration — données fictives.</p>
  </div></section>
  <section class="rh-section" style="padding-top:0"><div class="rh-container"><div class="rh-account">
    <aside class="rh-account-side">
      <div class="rh-account-id"><span class="rh-avatar">RO</span><div><div style="font-weight:700">Opérateur</div><div class="tech">RH-OP-2041</div></div></div>
      <nav class="rh-account-nav" aria-label="Navigation du compte"><a class="active" href="#" aria-current="page">Tableau de bord</a><a href="#">Mes accès</a><a href="#">Commandes</a><a href="/cart">Panier</a><a href="#">Paramètres</a></nav>
    </aside>
    <div>
      <div class="rh-metric-grid"><div class="rh-metric"><div class="v">${active}</div><div class="l">Accès actifs</div></div><div class="rh-metric"><div class="v">${demoOrders.length}</div><div class="l">Commandes</div></div><div class="rh-metric"><div class="v">${euro(spend)}</div><div class="l">Total dépensé</div></div></div>
      <div class="rh-section-head" style="margin-bottom:16px"><div><span class="kicker">Historique</span><h2 style="font-size:24px">Mes commandes</h2></div><a class="rh-link" href="/shop">Nouvel accès ${I.arrow}</a></div>
      <table class="rh-table"><thead><tr><th>Dossier</th><th>Produit</th><th>Date</th><th>Renouvellement</th><th>Statut</th><th style="text-align:right">Prix</th></tr></thead><tbody>
        ${demoOrders.map((o) => `<tr><td class="mono">${o.id}</td><td>${esc(o.product)}</td><td class="mono">${o.date}</td><td class="mono">${o.renew}</td><td><span class="rh-pill ${o.status === 'Actif' ? 'on' : 'off'}">${o.status}</span></td><td class="mono" style="text-align:right;color:var(--white)">${euro(o.price)}</td></tr>`).join('')}
      </tbody></table>
      <div class="rh-section-head" style="margin:40px 0 12px"><div><span class="kicker" style="color:var(--violet)">Communauté</span><h2 style="font-size:24px">Mes découvertes partagées</h2></div><button class="rh-link" data-open-submit type="button" style="background:transparent;border:0;padding:0;cursor:pointer">Partager ${I.arrow}</button></div>
      <div class="rh-panel">
        <div class="rh-shares" data-my-shares></div>
        <div class="rh-shares">
          ${demoShares.map((s) => `<div class="rh-share-row"><div><div class="s-name"><a href="${s.url}" target="_blank" rel="noopener noreferrer">${esc(s.name)} ↗</a></div><div class="s-meta">${esc(s.type)} · ${s.date} · ${esc(s.desc)}</div></div><span class="rh-pill ${/publi/i.test(s.status) ? 'on' : 'off'}">${esc(s.status)}</span></div>`).join('')}
        </div>
      </div>
    </div>
  </div></div></section>`;
}

function renderCart() {
  const lines = demoCart.map((l) => ({ p: products.find((x) => x.slug === l.slug), qty: l.qty })).filter((l) => l.p);
  const subtotal = lines.reduce((s, l) => s + l.p.price * l.qty, 0);
  return `
  <section class="rh-pagehead"><div class="rh-container">
    <div class="rh-breadcrumb"><a href="/">RH</a> <span>/</span> <span class="tech-accent">PANIER</span></div>
    <span class="kicker" style="margin-top:16px;display:inline-flex">Sas de commande</span><h1>Ton panier</h1>
  </div></section>
  <section class="rh-section" style="padding-top:0"><div class="rh-container"><div class="rh-cart">
    <div class="rh-panel" data-cart-lines>
      ${lines.map((l) => `<div class="rh-cart-line" data-price="${l.p.price * l.qty}" data-name="${esc(l.p.name)}"><img src="${IMG(l.p)}" alt="${esc(l.p.name)}" width="64" height="80"><div><h4>${esc(l.p.name)}${l.p.variant ? ' · ' + esc(l.p.variant) : ''}</h4><div class="meta">${l.p.dossier} · ${l.p.duration} · ${esc(l.p.delivery)}</div><button class="rh-remove" data-remove type="button">${I.close.replace('width="20" height="20"', 'width="12" height="12"')} Retirer</button></div><div class="price">${euro(l.p.price * l.qty)}</div></div>`).join('')}
      <div style="margin-top:16px" data-cart-continue><a class="rh-link" href="/shop">Continuer mes achats ${I.arrow}</a></div>
    </div>
    <aside class="rh-summary">
      <h3 style="font-size:16px;text-transform:uppercase;margin-bottom:12px">Récapitulatif</h3>
      <div class="rh-summary-row"><span style="color:var(--text-dim)">Sous-total</span><span class="mono" data-cart-subtotal>${euro(subtotal)}</span></div>
      <div class="rh-summary-row"><span style="color:var(--text-dim)">Livraison numérique</span><span class="mono" style="color:var(--verified)">Incluse</span></div>
      <div class="rh-summary-row total"><span>Total</span><span data-cart-total>${euro(subtotal)}</span></div>
      <a class="rh-btn rh-btn-primary rh-magnetic" data-magnetic="0.2" href="/checkout" style="width:100%;margin-top:16px">Passer au paiement ${I.arrow}</a>
      <p class="rh-secure-note" style="margin-top:14px;justify-content:center">${I.lock} Paiement chiffré · aucune donnée carte stockée</p>
    </aside>
  </div></div></section>`;
}

function renderCheckout() {
  const lines = demoCart.map((l) => products.find((x) => x.slug === l.slug)).filter(Boolean);
  const total = lines.reduce((s, p) => s + p.price, 0);
  return `
  <section class="rh-pagehead"><div class="rh-container">
    <div class="rh-breadcrumb"><a href="/">RH</a> <span>/</span> <a href="/cart">PANIER</a> <span>/</span> <span class="tech-accent">PAIEMENT</span></div>
    <span class="kicker" style="margin-top:16px;display:inline-flex">Terminal sécurisé</span><h1>Finaliser la commande</h1>
    <p class="rh-secure-note" style="margin-top:10px">${I.lock} Connexion chiffrée · les détails de paiement sont saisis chez le prestataire, jamais sur RevolutionHub.</p>
  </div></section>
  <section class="rh-section" style="padding-top:0"><div class="rh-container"><div class="rh-checkout">
    <div class="rh-panel"><form class="rh-form" aria-label="Formulaire de paiement (démonstration)">
      <div class="rh-field"><label for="co-email">Email de livraison</label><input id="co-email" class="rh-input" type="email" inputmode="email" placeholder="operateur@exemple.com" autocomplete="email"></div>
      <fieldset style="border:0;padding:0;margin:0"><legend style="font-family:var(--font-mono);font-size:11px;text-transform:uppercase;letter-spacing:0.08em;color:var(--text-dim);margin-bottom:8px">Moyen de paiement</legend>
        <div class="rh-radio-group">
          <label class="rh-radio"><input type="radio" name="pay" checked> <span>Carte bancaire <span class="tech" style="margin-left:6px">Visa · Mastercard</span></span></label>
          <label class="rh-radio"><input type="radio" name="pay"> <span>PayPal</span></label>
          <label class="rh-radio"><input type="radio" name="pay"> <span>Crypto <span class="tech" style="margin-left:6px">BTC · USDT</span></span></label>
        </div>
      </fieldset>
      <button class="rh-btn rh-btn-primary rh-magnetic" data-magnetic="0.2" type="button" style="margin-top:8px">Continuer vers le prestataire · ${euro(total)}</button>
      <p class="rh-demo-note">Démonstration — aucun paiement réel n’est traité.</p>
    </form></div>
    <aside class="rh-summary">
      <h3 style="font-size:16px;text-transform:uppercase;margin-bottom:12px">Commande</h3>
      ${lines.map((p) => `<div class="rh-summary-row"><span style="color:var(--text-dim)">${esc(p.name)}</span><span class="mono">${euro(p.price)}</span></div>`).join('')}
      <div class="rh-summary-row"><span style="color:var(--text-dim)">Livraison numérique</span><span class="mono" style="color:var(--verified)">Incluse</span></div>
      <div class="rh-summary-row total"><span>Total</span><span>${euro(total)}</span></div>
      <p class="rh-secure-note" style="margin-top:14px;justify-content:center">${I.shield} Garantie remplacement incluse</p>
    </aside>
  </div></div></section>`;
}

function renderLegal(doc) {
  return `
  <section class="rh-pagehead"><div class="rh-container">
    <div class="rh-breadcrumb"><a href="/">RH</a> <span>/</span> <span class="tech-accent">LÉGAL · ${doc.code}</span></div>
    <span class="kicker" style="margin-top:16px;display:inline-flex">Mis à jour ${doc.updated}</span>
    <h1>${esc(doc.title)}</h1><p class="rh-demo-note">Modèle de démonstration — à valider par un juriste avant mise en production.</p>
  </div></section>
  <section class="rh-section" style="padding-top:0"><div class="rh-container"><div class="rh-legal">
    <nav class="rh-legal-nav" aria-label="Documents légaux">${legalDocs.map((d) => `<a class="${d.slug === doc.slug ? 'active' : ''}" href="/legal/${d.slug}"${d.slug === doc.slug ? ' aria-current="page"' : ''}>${esc(d.title)}</a>`).join('')}</nav>
    <div class="rh-legal-body"><p style="margin-bottom:24px">${esc(doc.intro)}</p>${doc.sections.map((s) => `<h2>${esc(s.h)}</h2><p>${esc(s.p)}</p>`).join('')}</div>
  </div></div></section>`;
}

/* ---------- shell + assemblage ---------- */
function shell(main, { loader = false } = {}) {
  return `<!doctype html>
<html lang="fr"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>RevolutionHub — Field Station (preview)</title>
<meta name="theme-color" content="#04070E">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Exo+2:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap" rel="stylesheet">
<script>try{if(sessionStorage.getItem('rh-nav'))document.documentElement.classList.add('rh-arriving')}catch(e){}</script>
<style>:root{--font-exo:'Exo 2';--font-inter:'Inter';--font-jetbrains:'JetBrains Mono';}
${css}</style></head>
<body>
<a href="#main" class="skip-link">Aller au contenu</a>
<div class="rh-backdrop" aria-hidden="true"><canvas class="rh-gl"></canvas><div class="rh-grid-layer"></div><canvas class="rh-net"></canvas><div class="rh-scanbeam"></div><div class="rh-scanlines"></div><div class="rh-vignette"></div></div>
<div class="rh-transition" data-transition aria-hidden="true"><div class="rh-transition-bar"><i></i></div><div class="rh-transition-label">TRANSFERT DE SESSION · <b>CANAL SÉCURISÉ</b></div></div>
${loader ? `<div class="rh-loader" aria-hidden="true"><div class="rh-scanlines"></div><div class="rh-loader-flare"></div><div class="rh-loader-card"><div class="rh-loader-logo">${logo(76)}</div><div class="rh-loader-title">REVOLUTIONHUB · <b>${esc(systemStatus.station)}</b></div><div class="rh-loader-log"><div>&gt; établissement du canal sécurisé…</div><div>&gt; contrôle d’autorisation <span class="ok">........ OK</span></div><div>&gt; synchronisation du catalogue <span class="ok">[ OK ]</span></div><div>&gt; onde porteuse <span class="lock">:: VERROUILLÉE</span></div><div>&gt; bienvenue, <span class="ok">OPÉRATEUR</span></div></div><div class="rh-loader-bar"><i></i></div><div class="rh-loader-meta"><span>DÉCRYPTAGE DU FLUX</span><span class="pct">000%</span></div><div class="rh-loader-skip"><button type="button">Entrer ▸</button></div></div></div>` : ''}
<header class="rh-header"><div class="rh-container">
  <a class="rh-brand" href="/" aria-label="RevolutionHub, accueil">${logo(36)}<span class="rh-name">Revolution<b>Hub</b></span></a>
  <nav class="rh-nav" aria-label="Navigation principale"><a href="/shop">Shop</a><a href="/discovery">Discovery Hub</a><a href="/how-it-works">Comment ça marche</a><a href="/support">Support</a></nav>
  <div class="rh-header-tools">
    <button class="rh-cmdk" data-open-palette type="button" aria-label="Ouvrir la palette de commandes">${I.search}<span class="rh-cmdk-label">RECHERCHER</span><kbd>⌘K</kbd></button>
    <button class="rh-icon-btn rh-sound-btn" data-sound type="button" aria-pressed="false" aria-label="Activer la musique d’ambiance" title="Musique d’ambiance"><span class="rh-eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span></button>
    <a class="rh-icon-btn" href="/account" aria-label="Mon compte">${I.user}</a>
    <a class="rh-icon-btn" href="/cart" aria-label="Panier">${I.cart}<span class="rh-cart-count" data-cart-count>0</span></a>
    <button class="rh-icon-btn rh-menu-btn" data-open-menu type="button" aria-label="Ouvrir le menu">${I.menu}</button>
  </div>
</div></header>
<div class="rh-marquee" aria-hidden="true"><div class="rh-marquee-track">${marq}</div></div>
<main id="main" class="rh-page">${main}</main>
<footer class="rh-footer" id="footer"><div class="rh-container">
  <div class="rh-footer-grid">
    <div><a class="rh-brand" href="/" style="margin-bottom:16px">${logo(36)}<span class="rh-name">Revolution<b>Hub</b></span></a><p style="color:var(--text-dim);font-size:14px;max-width:34ch">${esc(MOTTO)}. Le field station de tes accès digitaux.</p><p class="rh-demo-note" style="margin-top:16px">Démonstration — données et prix illustratifs.</p></div>
    <div><h5>Shop</h5><ul><li><a href="/shop/streaming">Streaming</a></li><li><a href="/shop/sport">Sport</a></li><li><a href="/shop/musique">Musique</a></li><li><a href="/shop/gaming">Gaming</a></li></ul></div>
    <div><h5>Découvrir</h5><ul><li><a href="/discovery">Discovery Hub</a></li><li><a href="/discovery">Plateformes gratuites</a></li><li><a href="/discovery">Alternatives</a></li></ul></div>
    <div><h5>Aide</h5><ul><li><a href="/how-it-works">Comment ça marche</a></li><li><a href="/support">Support</a></li><li><a href="/account">Mon compte</a></li><li><a href="/legal/terms">Conditions</a></li><li><a href="/legal/privacy">Confidentialité</a></li></ul></div>
  </div>
  <div class="rh-footer-bottom"><span>© ${new Date().getFullYear()} RevolutionHub — field station fictif, sans affiliation réelle.</span><span>tty/0 :: ${esc(systemStatus.station)} · uptime ${esc(systemStatus.uptime)} · ${esc(systemStatus.lastCheck)}</span></div>
</div></footer>
<div class="rh-menu" data-menu role="dialog" aria-modal="true" aria-label="Menu principal">
  <div class="rh-menu-head"><a class="rh-brand" href="/">${logo(36)}<span class="rh-name">Revolution<b>Hub</b></span></a><button class="rh-icon-btn" data-close-menu type="button" aria-label="Fermer le menu">${I.close}</button></div>
  <div class="rh-menu-body">
    <nav class="rh-menu-links" aria-label="Navigation">
      ${[['/shop', 'Shop'], ['/discovery', 'Discovery Hub'], ['/how-it-works', 'Comment ça marche'], ['/support', 'Support'], ['/account', 'Mon compte'], ['/cart', 'Panier']].map(([h, l], i) => `<a class="rh-menu-link" href="${h}"><span class="idx">0${i + 1}</span>${l}</a>`).join('')}
    </nav>
    <div class="rh-menu-aside">
      <div><div class="tech" style="margin-bottom:12px">// secteurs actifs</div><div class="rh-menu-sectors">
        ${activeCategories.map((c) => `<a class="rh-menu-sector" href="/shop/${c.id}" data-accent="${c.accent}"><span class="d"></span>${catSvg(c.icon).replace('width="24" height="24"', 'width="16" height="16"')} ${esc(c.label)}</a>`).join('')}
      </div></div>
      <div class="rh-menu-status">
        <div class="row"><span>Statut système</span><b>${esc(systemStatus.service)}</b></div>
        <div class="row"><span>Disponibilité</span><span>${esc(systemStatus.uptime)}</span></div>
        <div class="row"><span>Livraison</span><span>${esc(systemStatus.deliveryEta)}</span></div>
        <div class="row"><span>Dernière vérif.</span><span>${esc(systemStatus.lastCheck)}</span></div>
      </div>
    </div>
  </div>
  <div class="rh-menu-foot"><span>${esc(MOTTO)}</span><span>${esc(systemStatus.station)}</span></div>
</div>
<div class="rh-overlay" data-palette role="dialog" aria-modal="true" aria-label="Palette de commandes"><div class="rh-palette"><div class="rh-palette-input">${I.search}<input type="text" placeholder="Rechercher un dossier ou une action…" aria-label="Recherche"></div><div class="rh-palette-list" role="listbox"></div><div class="rh-palette-foot"><span><kbd>↑</kbd><kbd>↓</kbd> naviguer</span><span><kbd>enter</kbd> ouvrir</span><span><kbd>esc</kbd> fermer</span></div></div></div>
<div class="rh-overlay" data-quickview role="dialog" aria-modal="true" aria-labelledby="rh-qv-title"><div class="rh-qv" data-qv-content></div></div>
<div class="rh-overlay" data-submit role="dialog" aria-modal="true" aria-labelledby="rh-submit-title"><div class="rh-submit">
  <div class="rh-submit-head"><div><h3 id="rh-submit-title">Partager une découverte</h3><span class="tech">// signal communautaire</span></div><button class="rh-icon-btn" data-submit-close type="button" aria-label="Fermer">${I.close}</button></div>
  <form data-submit-form novalidate>
    <div class="rh-field"><label for="d-name">Nom du service</label><input id="d-name" name="d-name" class="rh-input" type="text" placeholder="Ex. FreeTube" required></div>
    <div class="rh-field"><label for="d-type">Type</label><select id="d-type" name="d-type" class="rh-input"><option>Plateforme gratuite</option><option>Alternative</option></select></div>
    <div class="rh-field"><label for="d-url">Lien officiel</label><input id="d-url" name="d-url" class="rh-input" type="text" inputmode="url" placeholder="https://exemple.com" required></div>
    <div class="rh-field"><label for="d-desc">Description courte</label><textarea id="d-desc" name="d-desc" class="rh-input" placeholder="À quoi ça sert, ce que ça remplace…"></textarea></div>
    <div class="rh-field"><label for="d-author">Ton pseudo d’opérateur</label><input id="d-author" name="d-author" class="rh-input" type="text" placeholder="Opérateur"></div>
    <p data-submit-err aria-live="polite"></p>
    <button class="rh-btn rh-btn-primary rh-magnetic" data-magnetic="0.2" type="submit">Soumettre pour vérification</button>
    <p class="rh-submit-note">${I.lock} Vérifiée par un modérateur avant publication · attribution à ton pseudo.</p>
  </form>
</div></div>
<div id="rh-yt" class="rh-yt" aria-hidden="true"></div>
<script>
window.RH_CATALOG = { products: ${JSON.stringify(products.map((p) => ({ slug: p.slug, name: p.name, variant: p.variant, brand: p.brand, category: p.category, clearance: p.clearance, dossier: p.dossier, tagline: p.tagline, features: p.features, access: p.access, duration: p.duration, delivery: p.delivery, price: p.price, oldPrice: p.oldPrice, platforms: p.platforms, requirements: p.requirements, limitations: p.limitations, warranty: p.warranty, support: p.support, image: IMG(p) }))) } };
</script>
<script>${js}</script>
<script>window.RHInteractions && window.RHInteractions.init();</script>
</body></html>`;
}

// Liens internes -> fichiers du preview (navigation locale)
function fixLinks(html) {
  return html
    .replace(/href="\/product\/[a-z0-9-]+"/g, 'href="product.html"')
    .replace(/href="\/shop\/[a-z0-9-]+"/g, 'href="shop.html"')
    .replace(/href="\/shop"/g, 'href="shop.html"')
    .replace(/href="\/discovery"/g, 'href="discovery.html"')
    .replace(/href="\/how-it-works"/g, 'href="how-it-works.html"')
    .replace(/href="\/support"/g, 'href="support.html"')
    .replace(/href="\/account"/g, 'href="account.html"')
    .replace(/href="\/cart"/g, 'href="cart.html"')
    .replace(/href="\/checkout"/g, 'href="checkout.html"')
    .replace(/href="\/legal\/([a-z]+)"/g, 'href="legal-$1.html"')
    .replace(/href="\/#/g, 'href="index.html#')
    .replace(/href="\/"/g, 'href="index.html"');
}

const sample = popularProducts.find((p) => p.slug === 'netflix-profile') || products[0];
const pages = {
  'index.html': shell(renderHome(), { loader: true }),
  'shop.html': shell(renderShop(), { loader: false }),
  'discovery.html': shell(renderDiscovery(), { loader: false }),
  'product.html': shell(renderProduct(sample), { loader: false }),
  'how-it-works.html': shell(renderHowItWorks(), { loader: false }),
  'support.html': shell(renderSupport(), { loader: false }),
  'account.html': shell(renderAccount(), { loader: false }),
  'cart.html': shell(renderCart(), { loader: false }),
  'checkout.html': shell(renderCheckout(), { loader: false }),
  ...Object.fromEntries(legalDocs.map((d) => [`legal-${d.slug}.html`, shell(renderLegal(d), { loader: false })])),
};

await mkdir(outDir, { recursive: true });
for (const [name, html] of Object.entries(pages)) {
  await writeFile(resolve(outDir, name), fixLinks(html), 'utf8');
  console.log('écrit :', name, '(' + Math.round(html.length / 1024) + ' Ko)');
}
