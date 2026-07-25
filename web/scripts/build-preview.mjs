// Génère un preview HTML autonome multi-pages (mêmes CSS/JS/données que Next).
// Pages : index (accueil), shop, discovery, product (échantillon).
//   node scripts/build-preview.mjs
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  categories, activeCategories, popularProducts, offerProducts, discoveries,
  platform, products, MOTTO, PROMISE, productsByCategory, allDiscoveries, discoveriesOf,
  recentlyVerified, discoveryTags, contributors,
} from '../lib/catalog.js';
import { steps, faqs, supportChannels, legalDocs, demoOrders, demoShares, demoCart, moderationWorkflow, communityRules } from '../lib/content.js';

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
const marqItems = [PROMISE, `${platform.published} DÉCOUVERTES PUBLIÉES`, `${platform.families} FAMILLES : GRATUIT · ALTERNATIVES`, `${platform.contributors} CONTRIBUTEURS`, 'SOURCE OFFICIELLE POUR CHAQUE FICHE', 'MODÉRATION AVANT PUBLICATION'];
const marq = [...marqItems, ...marqItems, ...marqItems, ...marqItems, ...marqItems, ...marqItems].map((t) => `<span><b>◆</b> ${esc(t)}</span>`).join('');

/* ---------- pages (contenu de <main>) ---------- */
/** Une découverte, à plat (vues liste). */
const signalCard = (d, showFamily = false) => `
  <div class="rh-terminal" data-accent="${d.accent}">
    <div class="rh-signal">
      <div>
        <div class="s-name"><a href="${d.url}" target="_blank" rel="noopener noreferrer">${esc(d.name)} ↗</a></div>
        <div class="s-desc">${esc(d.desc)}</div>
        ${d.replaces ? `<div class="s-replaces">Remplace : ${esc(d.replaces)}</div>` : ''}
        <div class="s-author">Partagé par <a href="/community">${esc(d.author)}</a>${showFamily ? ' · ' + esc(d.familyLabel) : ''}</div>
        <div class="rh-verified-line">${I.check} VÉRIFIÉ ${esc(d.verifiedAt)} · source officielle</div>
      </div>
      <span class="s-tag">${esc(d.tag)}</span>
    </div>
  </div>`;
const signalList = (items, showFamily = false) => items.length
  ? `<div class="rh-discovery-list">${items.map((d) => signalCard(d, showFamily)).join('')}</div>`
  : `<p class="tech" style="padding:40px 0;color:var(--text-dim)">// aucune découverte publiée pour le moment.</p>`;

const quickAccess = () => `
  <div class="rh-quick-access">
    <a class="rh-quick" href="/alternatives" data-accent="magenta"><span class="ico">${catSvg('switch').replace('width="24" height="24"', 'width="18" height="18"')}</span><span><span class="t">Trouver une alternative</span><span class="s">${discoveriesOf('alternatives').length} fiches</span></span></a>
    <a class="rh-quick" href="/free-platforms" data-accent="violet"><span class="ico">${catSvg('gift').replace('width="24" height="24"', 'width="18" height="18"')}</span><span><span class="t">Plateformes gratuites</span><span class="s">${discoveriesOf('free').length} fiches</span></span></a>
    <a class="rh-quick" href="/discovery" data-accent="cyan"><span class="ico">${I.eye}</span><span><span class="t">Tout le hub</span><span class="s">${platform.published} découvertes</span></span></a>
    <a class="rh-quick" href="/community" data-accent="blue"><span class="ico">${I.shield}</span><span><span class="t">Communauté</span><span class="s">${platform.contributors} contributeurs</span></span></a>
  </div>`;

const protocolItems = [
  [I.shield, 'Source officielle', 'Chaque fiche renvoie au site officiel du service, jamais à un miroir ou un lien détourné.'],
  [I.check, 'Vérifié avant publication', 'Une contribution passe en révision. Elle n’apparaît qu’après validation par la modération.'],
  [I.eye, 'Limites annoncées', 'Modèle tarifaire, compte requis, restrictions : ce qui coince est écrit, pas caché.'],
  [catSvg('spark'), 'Attribution', 'Le contributeur à l’origine du signal est crédité sur la fiche publiée.'],
];

function renderHome() {
  const free = discoveries.find((f) => f.id === 'free');
  const alt = discoveries.find((f) => f.id === 'alternatives');
  return `
  <section class="rh-hero"><div class="rh-container rh-hero-inner">
    <span class="rh-eyebrow"><span class="rh-dot"></span> ${esc(platform.station)} · RÉSEAU COMMUNAUTAIRE</span>
    <h1>Découvre mieux.<br><span class="grad">Dépense moins<span class="flick">.</span></span></h1>
    <p class="rh-hero-sub">Bons plans, alternatives crédibles et plateformes gratuites — partagés par la communauté, vérifiés avant publication, avec la source officielle de chaque service.</p>
    <div class="rh-search" data-search>
      <label class="sr-only" for="rh-q">Rechercher une découverte, une alternative ou un service</label>
      <div class="rh-search-shell">${I.search}<input id="rh-q" type="search" autocomplete="off" placeholder="Que veux-tu remplacer, trouver ou économiser ?"><a class="rh-btn rh-btn-primary rh-magnetic" data-magnetic="0.2" href="/discovery">Explorer les découvertes ${I.arrow}</a><span class="rh-search-scan"></span></div>
      <div class="rh-suggests" role="listbox" aria-label="Suggestions"></div>
      <div class="rh-quick-chips"><span class="tech">// besoins couverts</span>${discoveryTags.map((c) => `<button class="rh-chip" data-chip="${esc(c)}" type="button">${esc(c)}</button>`).join('')}</div>
    </div>
    <div class="rh-hero-cta"><button class="rh-btn rh-btn-ghost" data-open-submit type="button">Partager un bon plan</button><a class="rh-btn rh-btn-ghost" href="/community#protocole">Comment on vérifie</a></div>
    ${quickAccess()}
  </div></section>

  <section class="rh-section" id="discovery" style="padding-top:0"><div class="rh-container">
    <div class="rh-section-head"><div><span class="kicker">Discovery Hub</span><h2>Deux familles, une exigence</h2><p>Plateformes réellement gratuites et alternatives crédibles. Chaque fiche pointe vers sa source officielle et affiche sa date de vérification.</p></div><a class="rh-link" href="/discovery">Ouvrir le hub ${I.arrow}</a></div>
    <div class="rh-discovery">${terminal(free)}${terminal(alt)}</div>
  </div></section>

  <section class="rh-section" id="verified"><div class="rh-container">
    <div class="rh-section-head"><div><span class="kicker" style="color:var(--verified)">Contrôle le plus récent</span><h2>Récemment vérifié</h2><p>Les dernières fiches passées en revue, de la vérification la plus récente à la plus ancienne.</p></div><a class="rh-link" href="/discovery">Tout le hub ${I.arrow}</a></div>
    ${signalList(recentlyVerified.slice(0, 4), true)}
  </div></section>

  <section class="rh-section" id="protocole"><div class="rh-container">
    <div class="rh-section-head"><div><span class="kicker">Protocole</span><h2>Pourquoi c’est fiable</h2><p>Aucune fiche n’est publiée sans contrôle. Le parcours d’une contribution est public.</p></div><a class="rh-link" href="/community#protocole">Le détail ${I.arrow}</a></div>
    <div class="rh-trust">${protocolItems.map(([ico, h, p]) => `<div class="rh-trust-item"><span class="ico">${ico}</span><div><h4>${h}</h4><p>${p}</p></div></div>`).join('')}</div>
  </div></section>

  <section class="rh-section" id="contribuer" style="padding-top:0"><div class="rh-container">
    <div class="rh-terminal hud" data-accent="cyan">
      <div class="rh-terminal-head"><h3>Tu connais un bon plan ?</h3></div>
      <p>Une plateforme gratuite, une alternative crédible, une offre légitime ? Propose-la : la modération la vérifie, puis elle est publiée à ton nom. Aucun contournement, aucune fraude.</p>
      <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:8px">
        <button class="rh-btn rh-btn-primary rh-magnetic" data-magnetic="0.2" data-open-submit type="button">Partager un bon plan ${I.arrow}</button>
        <a class="rh-btn rh-btn-ghost" href="/how-it-works">Comment ça marche</a>
      </div>
    </div>
  </div></section>

  <section class="rh-section" id="shop-teaser" style="padding-top:0"><div class="rh-container">
    <div class="rh-shop-teaser">
      <div>
        <span class="tech">// espace commercial séparé</span>
        <h3 style="margin-top:8px">Le shop RevolutionHub</h3>
        <p>Accès payants proposés par RevolutionHub, avec nature de l’accès, durée, livraison, compatibilité, restrictions, garantie et support. Distinct des contributions de la communauté.</p>
      </div>
      <a class="rh-btn rh-btn-ghost" href="/shop">Voir le shop (${products.length}) ${I.arrow}</a>
    </div>
    <p class="tech" style="margin-top:14px;color:var(--text-dim)">${esc(PROMISE)}</p>
  </div></section>`;
}

function renderFamily(id) {
  const f = discoveries.find((x) => x.id === id);
  const items = discoveriesOf(id);
  const isFree = id === 'free';
  return `
  <section class="rh-pagehead"><div class="rh-container">
    <div class="rh-breadcrumb"><a href="/">RH</a> <span>/</span> <a href="/discovery">DÉCOUVRIR</a> <span>/</span> <span class="tech-accent">${esc(f.label.toUpperCase())}</span></div>
    <span class="kicker" style="margin-top:16px;display:inline-flex;color:var(--${isFree ? 'violet' : 'magenta'})">${f.code}</span>
    <h1>${esc(f.label)}</h1>
    <p>${esc(f.blurb)} ${items.length} fiches publiées${isFree ? ', chacune renvoyant à son site officiel.' : ', chacune avec le service qu’elle remplace et sa date de vérification.'}</p>
    <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:22px">
      <button class="rh-btn rh-btn-primary rh-magnetic" data-magnetic="0.2" data-open-submit type="button">${isFree ? 'Proposer une plateforme' : 'Proposer une alternative'} ${I.arrow}</button>
      <a class="rh-btn rh-btn-ghost" href="${isFree ? '/alternatives' : '/free-platforms'}">${isFree ? 'Voir les alternatives' : 'Voir les plateformes gratuites'}</a>
    </div>
  </div></section>
  <section class="rh-section" style="padding-top:0"><div class="rh-container">${signalList(items)}</div></section>`;
}

function renderCommunity() {
  const byContributor = contributors
    .map((name) => ({ name, items: allDiscoveries.filter((d) => d.author === name) }))
    .sort((a, b) => b.items.length - a.items.length || a.name.localeCompare(b.name));
  return `
  <section class="rh-pagehead"><div class="rh-container">
    <div class="rh-breadcrumb"><a href="/">RH</a> <span>/</span> <span class="tech-accent">COMMUNAUTÉ</span></div>
    <span class="kicker" style="margin-top:16px;display:inline-flex">Le réseau</span>
    <h1>Communauté</h1>
    <p>Les découvertes du hub viennent de contributeurs. Chaque proposition est contrôlée avant publication, puis créditée.</p>
    <div class="rh-metric-grid" style="margin-top:26px">
      <div class="rh-metric"><div class="v">${platform.published}</div><div class="l">Découvertes publiées</div></div>
      <div class="rh-metric"><div class="v">${platform.contributors}</div><div class="l">Contributeurs crédités</div></div>
      <div class="rh-metric"><div class="v">${platform.families}</div><div class="l">Familles du hub</div></div>
    </div>
  </div></section>
  <section class="rh-section" id="protocole" style="padding-top:0"><div class="rh-container">
    <div class="rh-section-head"><div><span class="kicker" style="color:var(--verified)">Protocole de vérification</span><h2>Le trajet d’une contribution</h2><p>Un signal ne devient une fiche publique qu’au bout de ce parcours.</p></div></div>
    <div class="rh-steps">${moderationWorkflow.slice(0, 4).map((s, i) => `<div class="rh-step" data-accent="${['cyan', 'blue', 'violet', 'magenta'][i]}"><div class="rh-step-top"><span class="rh-step-n">0${i + 1}</span></div><h3>${esc(s.label)}</h3><p>${esc(s.desc)}</p><span class="rh-step-code">ÉTAT · ${s.code}</span></div>`).join('')}</div>
    <div class="rh-panel" style="margin-top:20px"><div class="tech" style="margin-bottom:12px">// après publication</div><div class="rh-shares">${moderationWorkflow.slice(4).map((s) => `<div class="rh-share-row"><div><div class="s-name">${esc(s.label)}</div><div class="s-meta">${esc(s.desc)}</div></div><span class="rh-pill off">${s.code}</span></div>`).join('')}</div></div>
  </div></section>
  <section class="rh-section" style="padding-top:0"><div class="rh-container">
    <div class="rh-section-head"><div><span class="kicker">Engagements</span><h2>Ce qu’on accepte, ce qu’on refuse</h2></div></div>
    <div class="rh-panel"><div class="rh-shares">${communityRules.map((r) => `<div class="rh-share-row"><div class="s-meta" style="font-family:var(--font-body);font-size:14px;color:var(--text)">${esc(r)}</div><span style="color:var(--verified)">${I.check}</span></div>`).join('')}</div></div>
  </div></section>
  <section class="rh-section" id="contributeurs" style="padding-top:0"><div class="rh-container">
    <div class="rh-section-head"><div><span class="kicker" style="color:var(--violet)">Crédits</span><h2>Contributeurs</h2><p>Chaque fiche publiée est attribuée à son auteur.</p></div></div>
    <div class="rh-discovery-list">${byContributor.map((c) => `<div class="rh-terminal" data-accent="violet"><div class="rh-terminal-head"><span class="rh-avatar" aria-hidden="true">${esc(c.name.slice(0, 2).toUpperCase())}</span><h3 style="font-size:18px">${esc(c.name)}</h3><span class="rh-terminal-code tech">${c.items.length} fiche${c.items.length > 1 ? 's' : ''}</span></div>${c.items.map((it) => signalCard(it, true).replace('<div class="rh-terminal" data-accent="' + it.accent + '">', '').replace(/<\/div>\s*$/, '')).join('')}</div>`).join('')}</div>
  </div></section>
  <section class="rh-section" id="contribuer" style="padding-top:0"><div class="rh-container">
    <div class="rh-terminal hud" data-accent="cyan">
      <div class="rh-terminal-head"><h3>Partager un bon plan</h3></div>
      <p>Propose une plateforme gratuite ou une alternative : indique le service, son lien officiel et ce qu’il remplace. La modération vérifie, puis publie à ton nom.</p>
      <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:8px">
        <button class="rh-btn rh-btn-primary rh-magnetic" data-magnetic="0.2" data-open-submit type="button">Proposer une découverte ${I.arrow}</button>
        <a class="rh-btn rh-btn-ghost" href="/free-platforms">Plateformes gratuites</a>
        <a class="rh-btn rh-btn-ghost" href="/alternatives">Alternatives</a>
      </div>
      <p class="rh-secure-note" style="margin-top:16px">${I.lock} Aucune fiche publiée sans contrôle · refus motivé en privé</p>
    </div>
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
    </div><a class="rh-link" href="/discovery">Discovery Hub ${I.arrow}</a></div>
    <p class="tech" style="color:var(--text-dim);margin-bottom:18px">// contenu commercial RevolutionHub · distinct des contributions de la communauté · livraison annoncée ${esc(platform.shopDeliveryEta)}</p>
    <div class="rh-filters" role="navigation" aria-label="Filtrer par catégorie">
      <span class="rh-filter-label">Secteur ::</span>
      <a class="rh-filter${!active ? ' active' : ''}" href="/shop"${!active ? ' aria-current="page"' : ''}>Tous</a>
      ${activeCategories.map((c) => `<a class="rh-filter${active === c.id ? ' active' : ''}" href="/shop/${c.id}" data-accent="${c.accent}"${active === c.id ? ' aria-current="page"' : ''}>${esc(c.label)}</a>`).join('')}
    </div>
  </div></section>
  ${!active ? `
  <section class="rh-section" id="popular" style="padding-top:0"><div class="rh-container">
    <div class="rh-section-head"><div><span class="kicker">Les plus demandés</span><h2>Nos meilleures offres</h2><p>Survole une tuile pour l’aperçu, ou ajoute directement au panier.</p></div></div>
    <div class="rh-grid">${popularProducts.map(card).join('')}</div>
  </div></section>
  <section class="rh-section" id="offers" style="padding-top:0"><div class="rh-container">
    <div class="rh-section-head"><div><span class="kicker" style="color:var(--warning)">Fenêtre limitée</span><h2>Offres du moment</h2><p>Sélection à prix réduit. Prix et disponibilités affichés en clair.</p></div></div>
    <div class="rh-offers-marquee" role="region" aria-label="Offres du moment, défilement automatique"><div class="rh-offers-track">${offerProducts.map(card).join('')}${offerProducts.map((p) => card(p).replace('<article class="rh-card"', '<article aria-hidden="true" class="rh-card"')).join('')}</div></div>
  </div></section>` : ''}
  <section class="rh-section" style="padding-top:0"><div class="rh-container">
    ${!active ? '<div class="rh-section-head"><div><span class="kicker">Catalogue</span><h2>Tous les accès</h2></div></div>' : ''}
    <div class="rh-grid">${list.map(card).join('')}</div>
  </div></section>`;
}

function renderDiscovery() {
  return `
  <section class="rh-pagehead"><div class="rh-container">
    <div class="rh-breadcrumb"><a href="/">RH</a> <span>/</span> <span class="tech-accent">DÉCOUVRIR</span></div>
    <span class="kicker" style="margin-top:16px;display:inline-flex;color:var(--violet)">Signaux communautaires</span>
    <h1>Discovery Hub</h1>
    <p>Deux familles uniquement : plateformes réellement gratuites et alternatives crédibles. ${platform.published} fiches publiées, chacune vérifiée avant mise en ligne et reliée à sa source officielle.</p>
    <div class="rh-filters" role="navigation" aria-label="Vues du hub" style="margin-top:22px">
      <span class="rh-filter-label">Vue ::</span>
      <a class="rh-filter active" href="/discovery" aria-current="page">Tout</a>
      <a class="rh-filter" href="/free-platforms" data-accent="violet">Gratuit</a>
      <a class="rh-filter" href="/alternatives" data-accent="magenta">Alternatives</a>
      <a class="rh-filter" href="#recent">Récemment vérifié</a>
    </div>
    <div class="rh-quick-chips" style="margin-top:14px"><span class="tech">// besoins</span>${discoveryTags.map((t) => `<button class="rh-chip" data-chip="${esc(t)}" type="button">${esc(t)}</button>`).join('')}</div>
  </div></section>
  <section class="rh-section" style="padding-top:0"><div class="rh-container">
    <div class="rh-discovery">${discoveries.map(terminal).join('')}</div>
  </div></section>
  <section class="rh-section" id="recent" style="padding-top:0"><div class="rh-container">
    <div class="rh-section-head"><div><span class="kicker" style="color:var(--verified)">Contrôle le plus récent</span><h2>Récemment vérifié</h2><p>Toutes les fiches, du contrôle le plus récent au plus ancien.</p></div><a class="rh-link" href="/community#protocole">Protocole ${I.arrow}</a></div>
    ${signalList(recentlyVerified, true)}
  </div></section>
  <section class="rh-section" id="submit" style="padding-top:0"><div class="rh-container">
    <div class="rh-terminal hud" data-accent="cyan">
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
    <div class="rh-status" style="margin-top:18px"><span class="rh-dot"></span> ${esc(platform.station)} · publication après vérification · livraison shop ${esc(platform.shopDeliveryEta)}</div>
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
${loader ? `<div class="rh-loader" aria-hidden="true"><div class="rh-loader-card"><div class="rh-loader-head"><span class="rh-loader-logo">${logo(26)}</span><span class="rh-loader-title">${esc(platform.station)}</span><span class="rh-dot"></span></div><div class="rh-loader-log"><div>&gt; connexion au réseau communautaire…</div><div>&gt; index des découvertes <span class="ok">[ OK ]</span></div><div>&gt; sources officielles <span class="lock">:: VÉRIFIÉES</span></div></div><div class="rh-loader-bar"><i></i></div><div class="rh-loader-skip"><button type="button">Masquer</button></div></div></div>` : ''}
<header class="rh-header"><div class="rh-container">
  <a class="rh-brand" href="/" aria-label="RevolutionHub, accueil">${logo(36)}<span class="rh-name">Revolution<b>Hub</b></span></a>
  <nav class="rh-nav" aria-label="Navigation principale"><a href="/discovery">Découvrir</a><a href="/alternatives">Alternatives</a><a href="/free-platforms">Plateformes gratuites</a><a href="/community">Communauté</a><a class="rh-nav-secondary" href="/shop">Shop</a></nav>
  <div class="rh-header-tools">
    <button class="rh-cmdk" data-open-palette type="button" aria-label="Ouvrir la recherche">${I.search}<span class="rh-cmdk-label">RECHERCHER</span><kbd>⌘K</kbd></button>
    <button class="rh-btn rh-btn-share" data-open-submit type="button"><span class="rh-share-label">Partager un bon plan</span><span class="rh-share-short" aria-hidden="true">Partager</span></button>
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
    <div><a class="rh-brand" href="/" style="margin-bottom:16px">${logo(36)}<span class="rh-name">Revolution<b>Hub</b></span></a><p style="color:var(--text-dim);font-size:14px;max-width:34ch">${esc(PROMISE)}</p><p class="rh-demo-note" style="margin-top:16px">Démonstration — contenu et catalogue illustratifs.</p></div>
    <div><h5>Découvrir</h5><ul><li><a href="/discovery">Discovery Hub</a></li><li><a href="/alternatives">Alternatives</a></li><li><a href="/free-platforms">Plateformes gratuites</a></li></ul></div>
    <div><h5>Communauté</h5><ul><li><a href="/community">Le réseau</a></li><li><a href="/community#protocole">Protocole de vérification</a></li><li><a href="/account">Mes contributions</a></li></ul></div>
    <div><h5>Contribuer</h5><ul><li><a href="/community#contribuer">Partager un bon plan</a></li><li><a href="/how-it-works">Comment ça marche</a></li><li><a href="/support">Signaler un contenu</a></li></ul></div>
    <div><h5>Shop</h5><ul><li><a href="/shop">Catalogue</a></li><li><a href="/cart">Panier</a></li><li><a href="/support">Support commande</a></li></ul></div>
    <div><h5>Aide &amp; légal</h5><ul><li><a href="/support">Support</a></li><li><a href="/legal/terms">Conditions</a></li><li><a href="/legal/privacy">Confidentialité</a></li><li><a href="/legal/refund">Remboursement</a></li></ul></div>
  </div>
  <div class="rh-footer-bottom"><span>© ${new Date().getFullYear()} RevolutionHub — field station fictif, sans affiliation réelle.</span><span>tty/0 :: ${esc(platform.station)} · ${platform.published} découvertes · publication après vérification</span></div>
</div></footer>
<div class="rh-menu" data-menu role="dialog" aria-modal="true" aria-label="Menu principal">
  <div class="rh-menu-head"><a class="rh-brand" href="/">${logo(36)}<span class="rh-name">Revolution<b>Hub</b></span></a><button class="rh-icon-btn" data-close-menu type="button" aria-label="Fermer le menu">${I.close}</button></div>
  <div class="rh-menu-body">
    <nav class="rh-menu-links" aria-label="Navigation">
      ${[['/discovery', 'Découvrir'], ['/alternatives', 'Alternatives'], ['/free-platforms', 'Plateformes gratuites'], ['/community', 'Communauté'], ['/how-it-works', 'Comment ça marche'], ['/shop', 'Shop']].map(([h, l], i) => `<a class="rh-menu-link" href="${h}"><span class="idx">0${i + 1}</span>${l}</a>`).join('')}
    </nav>
    <div class="rh-menu-aside">
      <div>
        <div class="tech" style="margin-bottom:12px">// familles du hub</div><div class="rh-menu-sectors">
        ${discoveries.map((f) => `<a class="rh-menu-sector" href="${f.id === 'free' ? '/free-platforms' : '/alternatives'}" data-accent="${f.accent}"><span class="d"></span>${catSvg(f.icon).replace('width="24" height="24"', 'width="16" height="16"')} ${esc(f.label)}</a>`).join('')}
        </div>
        <div class="tech" style="margin:18px 0 12px">// besoins couverts</div><div class="rh-menu-sectors">
        ${discoveryTags.map((t) => `<a class="rh-menu-sector" href="/discovery" data-accent="cyan"><span class="d"></span> ${esc(t)}</a>`).join('')}
        </div>
      </div>
      <div class="rh-menu-status">
        <div class="row"><span>Découvertes publiées</span><b>${platform.published}</b></div>
        <div class="row"><span>Familles</span><span>${platform.families}</span></div>
        <div class="row"><span>Contributeurs</span><span>${platform.contributors}</span></div>
        <div class="row"><span>Publication</span><span>après vérification</span></div>
      </div>
    </div>
  </div>
  <div class="rh-menu-foot"><span>${esc(PROMISE)}</span><span>${esc(platform.station)}</span></div>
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
window.RH_CATALOG = { products: ${JSON.stringify(products.map((p) => ({ slug: p.slug, name: p.name, variant: p.variant, brand: p.brand, category: p.category, clearance: p.clearance, dossier: p.dossier, tagline: p.tagline, features: p.features, access: p.access, duration: p.duration, delivery: p.delivery, price: p.price, oldPrice: p.oldPrice, platforms: p.platforms, requirements: p.requirements, limitations: p.limitations, warranty: p.warranty, support: p.support, image: IMG(p) }))) }, discoveries: ${JSON.stringify(allDiscoveries)} };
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
    .replace(/href="\/alternatives"/g, 'href="alternatives.html"')
    .replace(/href="\/free-platforms"/g, 'href="free-platforms.html"')
    .replace(/href="\/community#([a-z]+)"/g, 'href="community.html#$1"')
    .replace(/href="\/community"/g, 'href="community.html"')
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
  'alternatives.html': shell(renderFamily('alternatives'), { loader: false }),
  'free-platforms.html': shell(renderFamily('free'), { loader: false }),
  'community.html': shell(renderCommunity(), { loader: false }),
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
