/* ============================================================
   RevolutionHub — micro-interactions "field station"
   Framework-agnostic. Utilisé par l'app Next (client) et le preview.
   Jamais bloquant · jamais de son auto · reduced-motion + mobile respectés.
   ============================================================ */
(function () {
  'use strict';

  const RM = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const TOUCH = () => window.matchMedia('(hover: none)').matches;
  const LOW_POWER = () =>
    (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4) ||
    (navigator.deviceMemory && navigator.deviceMemory <= 4);

  let inited = false;

  function init(root) {
    if (inited) return;
    inited = true;
    root = root || document;

    if ((TOUCH() && LOW_POWER()) || (window.innerWidth < 560 && LOW_POWER())) {
      document.body.setAttribute('data-lite', 'true');
    }
    document.body.classList.add('rh-js');
    const lite = !!document.body.getAttribute('data-lite');

    initLoader(root);
    if (!RM()) {
      initPointerBackdrop(root);
      if (!lite) { initGL(root); initNetwork(root); }
      initParallaxScroll(root);
      if (!TOUCH()) { initTilt(root); initMagnetic(root); }
    }
    initReveal(root);
    initDecrypt(root);
    initCategoryLight(root);
    initSearch(root);
    initPalette(root);
    initQuickView(root);
    initCart(root);
    initSound(root);
    initToaster();
    initHoverSfx(root);
    initClickSfx();
    initFocusTrap(root);
    initMenu(root);
    initPageTransition(root);
    initSubmit(root);
    initMyShares();
    initCartRemove(root);
  }

  /* ---------- Scroll-reveal + stagger ---------- */
  function initReveal(root) {
    const targets = [];
    const seen = new Set();
    root.querySelectorAll('.rh-hero-inner, .rh-section, .rh-pagehead, .rh-product, .rh-account, .rh-cart, .rh-checkout, .rh-legal').forEach((sec) => {
      const container = sec.matches('.rh-hero-inner') ? sec : (sec.querySelector(':scope > .rh-container') || sec);
      const kids = Array.from(container.children);
      const list = kids.length ? kids : [sec];
      list.forEach((el) => {
        if (seen.has(el)) return; seen.add(el);
        el.setAttribute('data-reveal', ''); targets.push(el);
      });
    });
    const revealAll = () => targets.forEach((t) => { t.style.transition = 'none'; t.classList.add('in'); });
    // Pas d'animation utile : on affiche directement (reduced-motion, pas d'IO, onglet en arrière-plan).
    if (RM() || !('IntersectionObserver' in window) || document.visibilityState === 'hidden') { revealAll(); return; }
    // Filet de sécurité : ce qui est déjà à l'écran ne doit jamais rester masqué,
    // même si l'observateur ne se déclenche pas (onglet inactif, transition gelée…).
    setTimeout(() => {
      targets.forEach((t) => {
        if (t.classList.contains('in')) return;
        const r = t.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) { t.style.transition = 'none'; t.classList.add('in'); }
      });
    }, 1600);
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          const group = e.target.parentElement ? Array.from(e.target.parentElement.children).filter((c) => c.hasAttribute('data-reveal')) : [e.target];
          const i = Math.max(0, group.indexOf(e.target));
          e.target.style.transitionDelay = Math.min(i * 70, 350) + 'ms';
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    targets.forEach((t) => io.observe(t));
  }

  /* ---------- Décryptage de titre (effet terminal) ---------- */
  function initDecrypt(root) {
    const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#><*';
    const els = root.querySelectorAll('[data-decrypt], .rh-hero h1, .rh-section-head h2, .rh-pagehead h1');
    els.forEach((el) => {
      if (el.dataset.rhDec) return; el.dataset.rhDec = '1';
      if (RM()) return;
      // On ne décrypte que du texte simple : préserve les titres à balises (dégradé, etc.)
      if (el.children.length > 0) return;
      const final = el.textContent;
      /* requestAnimationFrame (et non setInterval) : l'effet est suspendu proprement
         quand l'onglet passe en arrière-plan, et le texte final est toujours restauré. */
      const run = () => {
        if (document.visibilityState === 'hidden') { el.textContent = final; return; }
        const step = Math.max(1, Math.round(final.length / 26));
        const started = performance.now();
        let frame = 0, last = 0;
        const tick = (now) => {
          // sécurité : au-delà de 1,2 s on affiche le texte, quoi qu'il arrive
          if (now - started > 1200) { el.textContent = final; return; }
          if (now - last >= 28) {
            last = now;
            let out = '';
            for (let i = 0; i < final.length; i++) {
              if (final[i] === ' ' || i < frame) out += final[i];
              else out += `<span class="rh-decrypt-c">${GLYPHS[(Math.random() * GLYPHS.length) | 0]}</span>`;
            }
            el.innerHTML = out;
            frame += step;
          }
          if (frame > final.length) { el.textContent = final; return; }
          requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      };
      if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver((ents) => ents.forEach((e) => { if (e.isIntersecting) { run(); io.unobserve(e.target); } }), { threshold: 0.4 });
        io.observe(el);
      } else run();
    });
  }

  /* ---------- Parallaxe multi-couches au scroll ---------- */
  function initParallaxScroll(root) {
    const bd = root.querySelector('.rh-backdrop');
    const grid = root.querySelector('.rh-grid-layer');
    if (!bd && !grid) return;
    let raf = null;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = null;
        const y = window.scrollY || 0;
        if (grid) grid.style.setProperty('--sy', Math.max(y * -0.06, -80) + 'px');
        if (bd) bd.style.transform = `translateY(${Math.min(y * 0.02, 40)}px)`;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- Piège de focus dans les modales ouvertes ---------- */
  function initFocusTrap(root) {
    const SEL = 'a[href],button:not([disabled]),input,[tabindex]:not([tabindex="-1"])';
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Tab') return;
      const overlay = root.querySelector('.rh-overlay.open, .rh-menu.open');
      if (!overlay) return;
      const f = Array.from(overlay.querySelectorAll(SEL)).filter((el) => el.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      else if (!overlay.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
    });
  }

  /* ---------- Séquence d'entrée (non bloquante) ----------
     Panneau ancré : le contenu est lisible et interactif immédiatement.
     Courte, masquable, une seule fois par session, retirée en reduced-motion. */
  function initLoader(root) {
    const el = root.querySelector('.rh-loader');
    if (!el) return;
    if (RM() || sessionStorage.getItem('rh-booted')) { el.remove(); return; }

    const lines = el.querySelectorAll('.rh-loader-log div');
    const bar = el.querySelector('.rh-loader-bar i');
    const DUR = 1800;
    lines.forEach((l, i) => setTimeout(() => { l.style.transition = 'opacity 200ms'; l.style.opacity = '1'; }, 120 + i * 280));

    const start = performance.now();
    let raf;
    function tick(now) {
      const t = Math.min((now - start) / DUR, 1);
      if (bar) bar.style.width = Math.round((1 - Math.pow(1 - t, 2)) * 100) + '%';
      if (t < 1) raf = requestAnimationFrame(tick); else setTimeout(finish, 400);
    }
    function finish() {
      if (el.classList.contains('done')) return;
      el.classList.add('done');
      sessionStorage.setItem('rh-booted', '1');
      setTimeout(() => el.remove(), 420);
    }
    raf = requestAnimationFrame(tick);
    const btn = el.querySelector('.rh-loader-skip button');
    if (btn) btn.addEventListener('click', () => { cancelAnimationFrame(raf); finish(); });
    document.addEventListener('keydown', function esc(e) {
      if (e.key === 'Escape') { cancelAnimationFrame(raf); finish(); document.removeEventListener('keydown', esc); }
    });
  }

  /* ---------- Fond réactif + parallaxe ---------- */
  function initPointerBackdrop(root) {
    const bd = root.querySelector('.rh-backdrop');
    const grid = root.querySelector('.rh-grid-layer');
    if (!bd && !grid) return;
    let raf = null, tx = 28, ty = 8;
    window.addEventListener('pointermove', (e) => {
      tx = (e.clientX / window.innerWidth) * 100;
      ty = (e.clientY / window.innerHeight) * 100;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = null;
        if (bd) { bd.style.setProperty('--px', tx + '%'); bd.style.setProperty('--py', ty + '%'); }
        if (grid) { grid.style.setProperty('--gx', ((tx - 50) * -0.28) + 'px'); grid.style.setProperty('--gy', ((ty - 50) * -0.28) + 'px'); }
      });
    }, { passive: true });
  }

  /* ---------- Réseau de connexions ---------- */
  function initNetwork(root) {
    const canvas = root.querySelector('canvas.rh-net');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let w, h, dpr, nodes = [], mouse = { x: -999, y: -999 }, running = true, raf;
    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const r = canvas.getBoundingClientRect();
      w = r.width; h = r.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(Math.round((w * h) / 24000), 70);
      nodes = Array.from({ length: count }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.26, vy: (Math.random() - 0.5) * 0.26 }));
    }
    function step() {
      if (!running) return;
      ctx.clearRect(0, 0, w, h);
      for (const n of nodes) {
        n.x += n.vx; n.y += n.vy;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;
        const dx = n.x - mouse.x, dy = n.y - mouse.y;
        if (dx * dx + dy * dy < 15000) { n.x += dx * 0.007; n.y += dy * 0.007; }
      }
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i], b = nodes[j], dx = a.x - b.x, dy = a.y - b.y, d2 = dx * dx + dy * dy;
          if (d2 < 16000) { const o = 1 - d2 / 16000; ctx.strokeStyle = 'rgba(0,224,255,' + (o * 0.3).toFixed(3) + ')'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
        }
      }
      for (const n of nodes) { ctx.fillStyle = 'rgba(130,205,255,0.55)'; ctx.beginPath(); ctx.arc(n.x, n.y, 1.4, 0, Math.PI * 2); ctx.fill(); }
      raf = requestAnimationFrame(step);
    }
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', (e) => { const r = canvas.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; }, { passive: true });
    document.addEventListener('visibilitychange', () => { running = !document.hidden; if (running) step(); });
    resize(); step();
  }

  /* ---------- Tilt ---------- */
  function initTilt(root) {
    root.querySelectorAll('[data-tilt]').forEach((el) => {
      const max = parseFloat(el.getAttribute('data-tilt')) || 6;
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        el.style.transform = `perspective(760px) rotateX(${(0.5 - py) * max}deg) rotateY(${(px - 0.5) * max}deg) translateY(-4px)`;
        el.style.setProperty('--lx', px * 100 + '%'); el.style.setProperty('--ly', py * 100 + '%');
      });
      el.addEventListener('pointerleave', () => { el.style.transform = ''; });
    });
  }

  /* ---------- Boutons magnétiques ---------- */
  function initMagnetic(root) {
    root.querySelectorAll('.rh-magnetic').forEach((el) => {
      const strength = parseFloat(el.getAttribute('data-magnetic')) || 0.3;
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', ((e.clientX - r.left - r.width / 2) * strength) + 'px');
        el.style.setProperty('--my', ((e.clientY - r.top - r.height / 2) * strength) + 'px');
      });
      el.addEventListener('pointerleave', () => { el.style.setProperty('--mx', '0px'); el.style.setProperty('--my', '0px'); });
    });
  }

  function initCategoryLight(root) {
    root.querySelectorAll('.rh-cat').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--lx', ((e.clientX - r.left) / r.width) * 100 + '%');
        el.style.setProperty('--ly', ((e.clientY - r.top) / r.height) * 100 + '%');
      });
    });
  }

  /* ---------- Recherche ---------- */
  function getCatalog() { return (window.RH_CATALOG && window.RH_CATALOG.products) || []; }
  function getDiscoveries() { return (window.RH_CATALOG && window.RH_CATALOG.discoveries) || []; }
  function initSearch(root) {
    const wrap = root.querySelector('[data-search]');
    if (!wrap) return;
    const shell = wrap.querySelector('.rh-search-shell');
    const input = wrap.querySelector('input');
    const list = wrap.querySelector('.rh-suggests');
    let active = -1, results = [];
    /* La recherche couvre les découvertes (gratuit / alternative) ET les produits du shop,
       chaque résultat affichant clairement son type. Découvertes en premier. */
    function render(q) {
      const ql = (q || '').toLowerCase();
      const disc = getDiscoveries()
        .filter((d) => !q || (d.name + ' ' + d.desc + ' ' + d.tag + ' ' + (d.replaces || '')).toLowerCase().includes(ql))
        .slice(0, 5)
        .map((d) => ({
          kind: 'discovery',
          label: d.name + (d.replaces ? ' · remplace ' + d.replaces : ''),
          type: d.family === 'free' ? 'Gratuit' : 'Alternative',
          href: d.url, external: true, accent: d.accent, name: d.name,
        }));
      const prod = getCatalog()
        .filter((p) => !q || (p.name + ' ' + p.brand + ' ' + p.category + ' ' + p.tagline).toLowerCase().includes(ql))
        .slice(0, q ? 4 : 3)
        .map((p) => ({
          kind: 'product',
          label: p.name + (p.variant ? ' · ' + p.variant : ''),
          type: 'Produit', href: '/product/' + p.slug, image: p.image, name: p.name,
        }));
      results = [...disc, ...prod];
      list.innerHTML = results.map((r, i) => {
        const thumb = r.image
          ? `<img src="${r.image}" alt="" width="34" height="34">`
          : `<span class="rh-suggest-dot" data-accent="${r.accent || 'cyan'}" aria-hidden="true"></span>`;
        const attrs = r.external ? ' target="_blank" rel="noopener noreferrer"' : '';
        return `<a class="rh-suggest${i === active ? ' active' : ''}" href="${r.href}"${attrs} data-i="${i}">
           ${thumb}<span>${r.label}</span><span class="tag">${r.type}</span></a>`;
      }).join('') ||
        `<div class="rh-suggest" style="color:var(--text-dim)">Aucun résultat. Propose ce bon plan à la communauté.</div>`;
    }
    input.addEventListener('input', () => { if (!RM()) { shell.classList.remove('scanning'); void shell.offsetWidth; shell.classList.add('scanning'); } active = -1; render(input.value.trim()); wrap.classList.add('open'); });
    input.addEventListener('focus', () => { render(input.value.trim()); wrap.classList.add('open'); });
    input.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') { e.preventDefault(); active = Math.min(active + 1, results.length - 1); render(input.value.trim()); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); active = Math.max(active - 1, 0); render(input.value.trim()); }
      else if (e.key === 'Enter') {
        const t = results[active] || results[0];
        if (t) {
          wrap.classList.remove('open');
          if (t.external) window.open(t.href, '_blank', 'noopener,noreferrer');
          else { try { if (!RM()) sessionStorage.setItem('rh-nav', '1'); } catch (err) {} window.location.href = t.href; }
        }
      }
      else if (e.key === 'Escape') { wrap.classList.remove('open'); input.blur(); }
    });
    document.addEventListener('click', (e) => { if (!wrap.contains(e.target)) wrap.classList.remove('open'); });
    root.querySelectorAll('[data-chip]').forEach((c) => c.addEventListener('click', () => { input.value = c.getAttribute('data-chip'); input.focus(); input.dispatchEvent(new Event('input')); }));
  }

  /* ---------- Command palette ---------- */
  function initPalette(root) {
    const overlay = root.querySelector('[data-palette]');
    if (!overlay) return;
    const input = overlay.querySelector('input');
    const listEl = overlay.querySelector('.rh-palette-list');
    let active = 0, items = [];
    // Priorité : découverte, alternatives, gratuit, contribution, favoris. Shop en dernier.
    const commands = [
      { group: 'Découvrir', label: 'Toutes les découvertes', tag: 'hub', run: () => nav('/discovery') },
      { group: 'Découvrir', label: 'Alternatives à un service', tag: 'vue', run: () => nav('/alternatives') },
      { group: 'Découvrir', label: 'Plateformes gratuites', tag: 'vue', run: () => nav('/free-platforms') },
      { group: 'Contribuer', label: 'Partager un bon plan', tag: 'action', run: () => { if (window.RH_openSubmit) window.RH_openSubmit(); else nav('/community#contribuer'); } },
      { group: 'Contribuer', label: 'Mes contributions', tag: 'compte', run: () => nav('/account') },
      { group: 'Contribuer', label: 'Communauté & protocole', tag: 'nav', run: () => nav('/community') },
      { group: 'Shop', label: 'Ouvrir le shop', tag: 'secondaire', run: () => nav('/shop') },
    ];
    function build(q) {
      const ql = (q || '').toLowerCase();
      const disc = getDiscoveries()
        .filter((d) => !q || (d.name + ' ' + d.desc + ' ' + d.tag + ' ' + (d.replaces || '')).toLowerCase().includes(ql))
        .slice(0, 6)
        .map((d) => ({
          group: 'Découvertes',
          label: d.name + (d.replaces ? ' · remplace ' + d.replaces : ''),
          tag: d.family === 'free' ? 'Gratuit' : 'Alternative',
          run: () => { if (d.url) window.open(d.url, '_blank', 'noopener,noreferrer'); },
        }));
      const prod = getCatalog().filter((p) => !q || (p.name + p.brand + p.category).toLowerCase().includes(ql)).slice(0, 4)
        .map((p) => ({ group: 'Produits du shop', label: p.name + (p.variant ? ' · ' + p.variant : ''), tag: 'Produit', run: () => { openQuickView(p.slug); } }));
      const cmds = commands.filter((c) => !q || c.label.toLowerCase().includes(ql));
      items = [...cmds, ...disc, ...prod];
      let html = '', last = '';
      items.forEach((it, i) => { if (it.group !== last) { html += `<div class="rh-palette-group">${it.group}</div>`; last = it.group; } html += `<div class="rh-palette-item${i === active ? ' active' : ''}" data-i="${i}"><span>${it.label}</span><span class="tag">${it.tag}</span></div>`; });
      listEl.innerHTML = html || `<div class="rh-palette-group">Aucun résultat</div>`;
      listEl.querySelectorAll('.rh-palette-item').forEach((el) => el.addEventListener('click', () => runItem(+el.getAttribute('data-i'))));
    }
    function open() { overlay.classList.add('open'); active = 0; input.value = ''; build(''); sfx('open'); setTimeout(() => input.focus(), 30); }
    function close() { overlay.classList.remove('open'); }
    function runItem(i) { const it = items[i]; if (it) { close(); it.run(); } }
    function nav(href) {
      close();
      // même comportement que la navigation interne (transition douce)
      try { if (!RM()) sessionStorage.setItem('rh-nav', '1'); } catch (e) {}
      window.location.href = href;
    }
    document.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); overlay.classList.contains('open') ? close() : open(); }
      else if (overlay.classList.contains('open')) {
        if (e.key === 'Escape') close();
        else if (e.key === 'ArrowDown') { e.preventDefault(); active = Math.min(active + 1, items.length - 1); build(input.value); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); active = Math.max(active - 1, 0); build(input.value); }
        else if (e.key === 'Enter') { e.preventDefault(); runItem(active); }
      }
    });
    input.addEventListener('input', () => { active = 0; build(input.value.trim()); });
    overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });
    root.querySelectorAll('[data-open-palette]').forEach((b) => b.addEventListener('click', open));
    window.RH_openPalette = open;
  }

  /* ---------- Quick view (dossier) ---------- */
  let openQuickView = function () {};
  function initQuickView(root) {
    const overlay = root.querySelector('[data-quickview]');
    if (!overlay) return;
    const body = overlay.querySelector('[data-qv-content]');
    let lastFocus = null;
    function find(slug) { return getCatalog().find((p) => p.slug === slug); }
    function open(slug) {
      const p = find(slug); if (!p) return;
      lastFocus = document.activeElement;
      const price = `<span class="now">${euro(p.price)}</span>${p.oldPrice ? `<span class="was">${euro(p.oldPrice)}</span>` : ''}<span class="per">/ ${p.duration.toLowerCase()}</span>`;
      const feats = (p.features || []).map((f) => `<span class="rh-feat">${f}</span>`).join('');
      body.innerHTML = `
        <button class="rh-icon-btn rh-qv-close" data-qv-close aria-label="Fermer">✕</button>
        <div class="rh-qv-grid">
          <div class="rh-qv-media" data-accent="${accentOf(p.category)}">
            <img src="${p.image}" alt="${p.name}"><div class="rh-card-scrim"></div>
            <div class="rh-card-top"><span class="rh-card-dossier">${p.dossier || ''}</span><span class="rh-clear">◈ ${p.clearance || 'PRIVÉ'}</span></div>
          </div>
          <div class="rh-qv-body" data-accent="${accentOf(p.category)}">
            <div class="rh-card-cat">${p.category} · dossier ${p.dossier || ''}</div>
            <h3 id="rh-qv-title">${p.name}${p.variant ? ' · ' + p.variant : ''}</h3>
            <p class="rh-qv-tag">${p.tagline}</p>
            <div class="rh-qv-price">${price}</div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px">${feats}</div>
            <div class="rh-qv-specs">
              <div class="rh-qv-spec"><div class="k">Nature de l'accès</div><div class="v">${p.access}</div></div>
              <div class="rh-qv-spec"><div class="k">Durée</div><div class="v">${p.duration}</div></div>
              <div class="rh-qv-spec"><div class="k">Livraison</div><div class="v">${p.delivery}</div></div>
              <div class="rh-qv-spec"><div class="k">Compatibilité</div><div class="v">${p.platforms.join(' · ')}</div></div>
              <div class="rh-qv-spec"><div class="k">Garantie</div><div class="v">${p.warranty}</div></div>
              <div class="rh-qv-spec"><div class="k">Support</div><div class="v">${p.support}</div></div>
            </div>
            <p class="rh-qv-restr"><strong>Restrictions :</strong> ${p.limitations} Pré-requis : ${p.requirements}.</p>
            <div class="rh-qv-actions">
              <button class="rh-add rh-magnetic" data-magnetic="0.25" data-add="${p.slug}">Ajouter · ${euro(p.price)}</button>
              <a class="rh-link" href="/product/${p.slug}">Dossier complet →</a>
            </div>
            <p class="rh-verified-line">✓ VÉRIFIÉ — données de démonstration</p>
          </div>
        </div>`;
      overlay.classList.add('open'); sfx('open');
      body.querySelector('[data-qv-close]').addEventListener('click', close);
      body.querySelector('[data-add]').addEventListener('click', () => addToCart(p));
      if (!RM() && !TOUCH()) initMagnetic(body);
      setTimeout(() => body.querySelector('[data-qv-close]').focus(), 30);
    }
    function close() { overlay.classList.remove('open'); if (lastFocus) lastFocus.focus(); }
    overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && overlay.classList.contains('open')) close(); });
    root.querySelectorAll('[data-qv]').forEach((b) => b.addEventListener('click', (e) => { e.preventDefault(); open(b.getAttribute('data-qv')); }));
    openQuickView = open;
    window.RH_openQuickView = open;
  }

  /* ---------- Panier ---------- */
  let cart = 0;
  function initCart(root) {
    root.querySelectorAll('[data-add]').forEach((b) => b.addEventListener('click', (e) => {
      e.preventDefault(); const p = getCatalog().find((x) => x.slug === b.getAttribute('data-add')); if (p) addToCart(p);
    }));
  }
  function addToCart(p) {
    cart++;
    const c = document.querySelector('[data-cart-count]');
    if (c) { c.textContent = cart; c.style.transform = 'scale(1.5)'; setTimeout(() => (c.style.transform = ''), 180); }
    sfx('add');
    toast('Ajouté · ' + p.name, euro(p.price) + ' / ' + p.duration.toLowerCase());
  }

  /* ---------- Son : SFX toujours actifs · MUSIQUE via le bouton ---------- */
  // Les effets d'interface (hover/clic/ajout) sont toujours actifs (après le
  // premier geste utilisateur, requis par le navigateur). Le bouton son ne
  // contrôle QUE la musique d'ambiance, qui n'est jamais lancée automatiquement.
  let musicOn = false, actx = null, master = null, sfxBus = null, ambient = null;
  function ensureCtx() {
    if (!actx) {
      actx = new (window.AudioContext || window.webkitAudioContext)();
      master = actx.createGain(); master.gain.value = 0.6; master.connect(actx.destination);
      sfxBus = actx.createGain(); sfxBus.gain.value = 0.5; sfxBus.connect(actx.destination);
    }
    if (actx.state === 'suspended') actx.resume();
  }
  // Drone de synthèse (repli si le lecteur YouTube est indisponible)
  function synthStart() {
    ensureCtx();
    if (ambient) return;
    const g = actx.createGain(); g.gain.value = 0.0001; g.connect(master);
    const lp = actx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 520; lp.connect(g);
    const o1 = actx.createOscillator(); o1.type = 'sawtooth'; o1.frequency.value = 55;
    const o2 = actx.createOscillator(); o2.type = 'sine'; o2.frequency.value = 82.5;
    o1.connect(lp); o2.connect(lp);
    const lfo = actx.createOscillator(); lfo.frequency.value = 0.07;
    const lfoG = actx.createGain(); lfoG.gain.value = 0.02; lfo.connect(lfoG); lfoG.connect(g.gain);
    o1.start(); o2.start(); lfo.start();
    g.gain.exponentialRampToValueAtTime(0.05, actx.currentTime + 1.5);
    ambient = { g, o1, o2, lfo };
  }
  function synthStop() {
    if (!ambient) return;
    const { g, o1, o2, lfo } = ambient;
    try { g.gain.exponentialRampToValueAtTime(0.0001, actx.currentTime + 0.4); setTimeout(() => { o1.stop(); o2.stop(); lfo.stop(); }, 450); } catch (e) {}
    ambient = null;
  }

  // Musique d'ambiance via le lecteur officiel YouTube (déclenché au clic, jamais autoplay).
  // NB prod : prévoir un fichier audio sous licence — un morceau YouTube en fond caché ne respecte pas les CGU.
  const YT_ID = 'gOtNC1BbFaI';
  let ytPlayer = null, ytReady = false, ytWanted = false;
  function loadYTApi() {
    return new Promise((resolve) => {
      if (window.YT && window.YT.Player) { resolve(); return; }
      const prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => { if (typeof prev === 'function') { try { prev(); } catch (e) {} } resolve(); };
      if (!document.getElementById('rh-yt-api')) {
        const s = document.createElement('script'); s.id = 'rh-yt-api'; s.src = 'https://www.youtube.com/iframe_api';
        s.onerror = () => resolve(); document.head.appendChild(s);
      }
    });
  }
  function musicPlay() {
    ytWanted = true;
    const host = document.getElementById('rh-yt');
    if (!host) { synthStart(); return; }
    loadYTApi().then(() => {
      if (!window.YT || !window.YT.Player) { synthStart(); return; }
      if (!ytPlayer) {
        try {
          ytPlayer = new window.YT.Player('rh-yt', {
            videoId: YT_ID,
            playerVars: { autoplay: 0, controls: 0, disablekb: 1, loop: 1, playlist: YT_ID, modestbranding: 1, playsinline: 1, rel: 0 },
            events: {
              onReady: (e) => { ytReady = true; try { e.target.setVolume(25); } catch (x) {} if (ytWanted) try { e.target.playVideo(); } catch (x) {} },
              onStateChange: (e) => { if (window.YT && e.data === window.YT.PlayerState.ENDED) { try { e.target.seekTo(0); e.target.playVideo(); } catch (x) {} } },
              onError: () => { synthStart(); },
            },
          });
        } catch (err) { synthStart(); }
      } else if (ytReady) { try { ytPlayer.setVolume(25); ytPlayer.playVideo(); } catch (e) {} }
    });
  }
  function musicStop() {
    ytWanted = false;
    if (ytPlayer && ytReady) { try { ytPlayer.pauseVideo(); } catch (e) {} }
    synthStop();
  }
  function initSound(root) {
    const pref = localStorage.getItem('rh-music');
    musicOn = pref === null ? true : pref === 'on'; // pré-activée par défaut (démarre au 1er geste)
    // Réveille l'AudioContext au premier geste (pour que les SFX fonctionnent)
    const wake = () => {
      ensureCtx();
      if (musicOn) musicPlay(); // reprise d'une préférence, sur geste utilisateur (jamais autoplay au chargement)
      window.removeEventListener('pointerdown', wake);
      window.removeEventListener('keydown', wake);
    };
    window.addEventListener('pointerdown', wake, { once: true });
    window.addEventListener('keydown', wake, { once: true });
    // Tentative immédiate dès l'introduction (si le navigateur l'autorise) ;
    // sinon le premier geste ci-dessus prend le relais.
    if (musicOn) { try { ensureCtx(); musicPlay(); } catch (e) {} }

    const btn = root.querySelector('[data-sound]');
    if (!btn) return;
    const paint = () => {
      btn.setAttribute('data-on', musicOn ? 'true' : 'false');
      btn.setAttribute('aria-pressed', musicOn);
      btn.title = musicOn ? 'Musique d’ambiance activée' : 'Musique d’ambiance désactivée';
      btn.setAttribute('aria-label', musicOn ? 'Couper la musique d’ambiance' : 'Activer la musique d’ambiance');
    };
    paint();
    btn.addEventListener('click', () => {
      musicOn = !musicOn; localStorage.setItem('rh-music', musicOn ? 'on' : 'off'); paint();
      if (musicOn) { musicPlay(); sfx('open'); } else { musicStop(); sfx('deny'); }
    });
  }
  function sfx(kind) {
    if (!actx || !sfxBus) return; // dispo dès le premier geste utilisateur
    try {
      const o = actx.createOscillator(), g = actx.createGain();
      const map = { hover: [880, 0.02, 0.08, 'sine'], click: [1180, 0.045, 0.05, 'square'], add: [660, 0.06, 0.2, 'triangle'], open: [520, 0.05, 0.16, 'triangle'], deny: [200, 0.05, 0.2, 'sawtooth'] };
      const [f, vol, dur, type] = map[kind] || map.open;
      o.type = type; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, actx.currentTime);
      g.gain.exponentialRampToValueAtTime(vol, actx.currentTime + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, actx.currentTime + dur);
      o.connect(g); g.connect(sfxBus); o.start(); o.stop(actx.currentTime + dur + 0.02);
    } catch (e) {}
  }
  function initHoverSfx(root) {
    let last = 0;
    const onEnter = () => { const now = Date.now(); if (now - last > 90) { last = now; sfx('hover'); } };
    root.querySelectorAll('.rh-card, .rh-cat, .rh-btn, .rh-add, .rh-chip, .rh-eye, .rh-filter, .rh-channel').forEach((el) => el.addEventListener('pointerenter', onEnter));
  }
  function initClickSfx() {
    const SEL = 'a,button,summary,[role="button"],.rh-radio,.rh-chip,.rh-filter,.rh-menu-sector,.rh-signal-link';
    let last = 0;
    document.addEventListener('pointerdown', (e) => {
      const t = e.target.closest && e.target.closest(SEL);
      if (!t) return;
      const now = Date.now(); if (now - last < 40) return; last = now;
      sfx('click');
    }, { passive: true });
  }

  /* ---------- Toasts ---------- */
  function initToaster() { if (document.querySelector('.rh-toasts')) return; const t = document.createElement('div'); t.className = 'rh-toasts'; t.setAttribute('aria-live', 'polite'); document.body.appendChild(t); }
  function toast(title, sub) {
    const wrap = document.querySelector('.rh-toasts'); if (!wrap) return;
    const el = document.createElement('div'); el.className = 'rh-toast';
    el.innerHTML = `<span class="ico">✓</span><div><div>${title}</div><div class="mono">${sub || ''}</div></div>`;
    wrap.appendChild(el);
    setTimeout(() => { el.style.transition = 'opacity 300ms, transform 300ms'; el.style.opacity = '0'; el.style.transform = 'translateX(20px)'; setTimeout(() => el.remove(), 320); }, 2600);
  }

  function euro(n) { return n.toFixed(2).replace('.', ',') + ' €'; }
  function accentOf(cat) { return ({ streaming: 'cyan', sport: 'blue', musique: 'violet', social: 'magenta', gaming: 'indigo' })[cat] || 'cyan'; }

  /* ---------- Menu plein écran immersif ---------- */
  function initMenu(root) {
    const menu = root.querySelector('[data-menu]');
    if (!menu) return;
    let lastFocus = null;
    const open = () => {
      lastFocus = document.activeElement;
      menu.classList.add('open');
      document.documentElement.style.overflow = 'hidden';
      sfx('open');
      const first = menu.querySelector('a,button');
      if (first) setTimeout(() => first.focus(), 40);
    };
    const close = () => {
      menu.classList.remove('open');
      document.documentElement.style.overflow = '';
      if (lastFocus) lastFocus.focus();
    };
    root.querySelectorAll('[data-open-menu]').forEach((b) => b.addEventListener('click', open));
    menu.querySelectorAll('[data-close-menu]').forEach((b) => b.addEventListener('click', close));
    menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => { document.documentElement.style.overflow = ''; }));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.classList.contains('open')) close(); });
    window.RH_openMenu = open;
  }

  /* ---------- Transition wipe entre pages ---------- */
  function initPageTransition(root) {
    const el = root.querySelector('[data-transition]');
    if (!el) return;
    // Arrivée : si on vient d'une navigation animée, on dévoile.
    // Le voile est déjà posé au premier rendu via <html class="rh-arriving">.
    const arriving = document.documentElement.classList.contains('rh-arriving');
    if (!RM() && (arriving || sessionStorage.getItem('rh-nav'))) {
      sessionStorage.removeItem('rh-nav');
      el.classList.add('cover');
      if (!arriving) { el.style.transition = 'none'; void el.offsetWidth; el.style.transition = ''; }
      requestAnimationFrame(() => requestAnimationFrame(() => {
        document.documentElement.classList.remove('rh-arriving');
        el.classList.add('reveal');
        setTimeout(() => { el.classList.remove('cover', 'reveal'); }, 1100);
      }));
    } else {
      document.documentElement.classList.remove('rh-arriving');
    }
    if (RM()) return;
    const internal = (a) => {
      const href = a.getAttribute('href') || '';
      if (!href || href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto') || a.target === '_blank' || a.hasAttribute('data-no-transition')) return false;
      return href.startsWith('/') || href.endsWith('.html');
    };
    document.addEventListener('click', (e) => {
      const a = e.target.closest && e.target.closest('a');
      if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
      if (!internal(a)) return;
      e.preventDefault();
      sessionStorage.setItem('rh-nav', '1');
      el.classList.add('cover');
      sfx('open');
      setTimeout(() => sfx('deny'), 260); // grésillement de glitch
      setTimeout(() => { window.location.href = a.href; }, 1050);
    });
  }

  /* ---------- Scène WebGL signature (repli auto si indispo) ---------- */
  function initGL(root) {
    const canvas = root.querySelector('canvas.rh-gl');
    if (!canvas) return;
    let gl;
    try { gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl'); } catch (e) { gl = null; }
    if (!gl) { canvas.remove(); return; }

    const vs = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.0,1.0);}';
    const fs = [
      'precision mediump float;',
      'uniform vec2 u_res;uniform float u_time;uniform vec2 u_mouse;',
      'float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}',
      'float noise(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.0-2.0*f);',
      'return mix(mix(hash(i),hash(i+vec2(1.0,0.0)),u.x),mix(hash(i+vec2(0.0,1.0)),hash(i+vec2(1.0,1.0)),u.x),u.y);}',
      'float fbm(vec2 p){float v=0.0,a=0.5;for(int i=0;i<5;i++){v+=a*noise(p);p*=2.0;a*=0.5;}return v;}',
      'void main(){',
      ' vec2 uv=gl_FragCoord.xy/u_res.xy;',
      ' vec2 p=(gl_FragCoord.xy-0.5*u_res)/u_res.y;',
      ' float t=u_time*0.04;',
      ' float n=fbm(p*2.0+vec2(t,-t*0.6));',
      ' float lines=sin(p.x*7.0+n*6.2831+t)*0.5+0.5;',
      ' vec2 m=(u_mouse-0.5)*vec2(u_res.x/u_res.y,1.0);',
      ' float d=length(p-m);',
      ' float glow=exp(-d*2.6);',
      ' vec3 base=mix(vec3(0.0,0.88,1.0),vec3(0.545,0.36,0.96),uv.y);',
      ' vec3 col=base*(0.06+0.12*n);',
      ' col+=vec3(0.0,0.88,1.0)*glow*0.9;',
      ' col+=vec3(1.0,0.0,0.83)*glow*glow*0.6;',
      ' col*=0.45+0.55*lines;',
      ' col*=smoothstep(1.35,0.15,length(p));',
      ' gl_FragColor=vec4(col,1.0);',
      '}',
    ].join('\n');

    function shader(type, src) { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || 'shader'); return s; }
    let prog;
    try {
      prog = gl.createProgram();
      gl.attachShader(prog, shader(gl.VERTEX_SHADER, vs));
      gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, fs));
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error('link');
    } catch (err) { canvas.remove(); return; }

    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'p');
    gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const uRes = gl.getUniformLocation(prog, 'u_res');
    const uTime = gl.getUniformLocation(prog, 'u_time');
    const uMouse = gl.getUniformLocation(prog, 'u_mouse');
    let mouse = [0.5, 0.5], W, H, running = true, start = performance.now(), raf;
    const DPR = Math.min(window.devicePixelRatio || 1, 1.5);
    function resize() { const r = canvas.getBoundingClientRect(); W = Math.max(1, r.width * DPR); H = Math.max(1, r.height * DPR); canvas.width = W; canvas.height = H; gl.viewport(0, 0, W, H); }
    function frame(now) {
      if (!running) return;
      gl.uniform2f(uRes, W, H);
      gl.uniform1f(uTime, (now - start) / 1000);
      gl.uniform2f(uMouse, mouse[0], mouse[1]);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      raf = requestAnimationFrame(frame);
    }
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', (e) => { mouse = [e.clientX / window.innerWidth, 1 - e.clientY / window.innerHeight]; }, { passive: true });
    document.addEventListener('visibilitychange', () => { running = !document.hidden; if (running) { start = performance.now() - 1; raf = requestAnimationFrame(frame); } });
    resize(); raf = requestAnimationFrame(frame);
  }

  /* ---------- Partage d'une découverte (démo, modération locale) ---------- */
  function getShares() { try { return JSON.parse(localStorage.getItem('rh-shares') || '[]'); } catch (e) { return []; } }
  function today() { const d = new Date(); const p = (n) => String(n).padStart(2, '0'); return `${p(d.getDate())}.${p(d.getMonth() + 1)}.${d.getFullYear()}`; }
  function esc(s) { return String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
  function statusPill(st) { const on = /publi/i.test(st); return `<span class="rh-pill ${on ? 'on' : 'off'}">${esc(st)}</span>`; }

  function renderSharesInto(container, shares, opts) {
    if (!container) return;
    if (!shares.length) { container.innerHTML = opts && opts.empty ? `<p class="tech" style="color:var(--text-dim)">${opts.empty}</p>` : ''; return; }
    container.innerHTML = shares.map((s) => `
      <div class="rh-share-row">
        <div>
          <div class="s-name"><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.name)} ↗</a></div>
          <div class="s-meta">${esc(s.type)} · ${esc(s.date || '')}${s.desc ? ' · ' + esc(s.desc) : ''}</div>
        </div>
        ${statusPill(s.status || 'En vérification')}
      </div>`).join('');
  }
  function refreshShares() {
    const mine = getShares();
    renderSharesInto(document.querySelector('[data-my-shares]'), mine, { empty: 'Aucune contribution pour le moment.' });
    renderSharesInto(document.querySelector('[data-pending-shares]'), mine.filter((s) => /vérif/i.test(s.status)), { empty: 'Aucune proposition en attente. Sois le premier à partager un signal.' });
  }
  function initMyShares() { refreshShares(); }

  function initSubmit(root) {
    const overlay = root.querySelector('[data-submit]');
    if (!overlay) return;
    const form = overlay.querySelector('[data-submit-form]');
    let lastFocus = null;
    const authorInput = form && form.querySelector('[name="d-author"]');
    if (authorInput) authorInput.value = localStorage.getItem('rh-operator') || '';

    const open = () => { lastFocus = document.activeElement; overlay.classList.add('open'); sfx('open'); setTimeout(() => { const f = form && form.querySelector('input,select,textarea'); if (f) f.focus(); }, 40); };
    const close = () => { overlay.classList.remove('open'); if (lastFocus) lastFocus.focus(); };
    root.querySelectorAll('[data-open-submit]').forEach((b) => b.addEventListener('click', (e) => { e.preventDefault(); open(); }));
    overlay.querySelectorAll('[data-submit-close]').forEach((b) => b.addEventListener('click', close));
    overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && overlay.classList.contains('open')) close(); });

    if (form) form.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const name = (fd.get('d-name') || '').toString().trim();
      let url = (fd.get('d-url') || '').toString().trim();
      const type = (fd.get('d-type') || 'Plateforme gratuite').toString();
      const desc = (fd.get('d-desc') || '').toString().trim();
      const author = (fd.get('d-author') || '').toString().trim() || 'Opérateur';
      const err = form.querySelector('[data-submit-err]');
      if (!name || !url) { if (err) err.textContent = 'Nom et lien officiel sont requis.'; sfx('deny'); return; }
      if (!/^https?:\/\//i.test(url)) url = 'https://' + url;
      if (err) err.textContent = '';
      localStorage.setItem('rh-operator', author);
      const shares = getShares();
      shares.unshift({ name, type, url, desc, author, status: 'En vérification', date: today() });
      localStorage.setItem('rh-shares', JSON.stringify(shares));
      refreshShares();
      form.reset();
      if (authorInput) authorInput.value = author;
      close();
      toast('Découverte soumise · ' + name, 'En attente de vérification par un modérateur');
    });
    window.RH_openSubmit = open;
  }

  /* ---------- Panier : retrait de ligne + recalcul ---------- */
  function initCartRemove(root) {
    const panel = root.querySelector('[data-cart-lines]');
    if (!panel) return;
    const fmt = (n) => n.toFixed(2).replace('.', ',') + ' €';
    function recompute() {
      const lines = Array.from(panel.querySelectorAll('.rh-cart-line'));
      const total = lines.reduce((s, l) => s + (parseFloat(l.getAttribute('data-price')) || 0), 0);
      const sub = document.querySelector('[data-cart-subtotal]');
      const tot = document.querySelector('[data-cart-total]');
      if (sub) sub.textContent = fmt(total);
      if (tot) tot.textContent = fmt(total);
      const count = document.querySelector('[data-cart-count]');
      if (count) count.textContent = lines.length;
      if (!lines.length) {
        const keep = panel.querySelector('[data-cart-continue]');
        panel.innerHTML = '<p class="rh-cart-empty">// panier vide — aucun dossier sélectionné.</p>';
        if (keep) panel.appendChild(keep);
      }
    }
    panel.querySelectorAll('[data-remove]').forEach((b) => b.addEventListener('click', (e) => {
      e.preventDefault();
      const line = b.closest('.rh-cart-line');
      const name = line && line.getAttribute('data-name');
      if (line) { line.style.transition = 'opacity .2s, transform .2s'; line.style.opacity = '0'; line.style.transform = 'translateX(-10px)'; setTimeout(() => { line.remove(); recompute(); }, 200); }
      sfx('deny');
      toast('Retiré' + (name ? ' · ' + name : ''), 'Article retiré du panier');
    }));
  }

  const API = { init, toast };
  if (typeof window !== 'undefined') {
    window.RHInteractions = API;
    if (document.currentScript && document.currentScript.hasAttribute('data-autoinit')) {
      if (document.readyState !== 'loading') init(); else document.addEventListener('DOMContentLoaded', () => init());
    }
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
})();
