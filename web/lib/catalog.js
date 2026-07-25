// RevolutionHub — source de données unique (accueil + pages).
// DONNÉES DE DÉMONSTRATION : prix, statuts et délais sont illustratifs.
// Aucune offre n'est présentée comme officielle. Conditions toujours affichées.

export const IS_DEMO = true;

export const MOTTO = 'ACCÉDER · CONNECTER · RÉVOLUTIONNER';

/** Promesse produit (plateforme communautaire de découverte). */
export const PROMISE = 'Découvre mieux. Dépense moins. Partage ce qui vaut le détour.';

/** @typedef {'streaming'|'sport'|'musique'|'social'|'gaming'|'creation'|'productivite'|'ia'} CategoryId */

export const categories = [
  { id: 'streaming', label: 'Streaming', code: 'STRM', accent: 'cyan', icon: 'play', count: 10, soon: false,
    blurb: 'Films, séries et chaînes en direct.' },
  { id: 'sport', label: 'Sport', code: 'SPRT', accent: 'blue', icon: 'trophy', count: 3, soon: false,
    blurb: 'Matchs, courses et combats en direct.' },
  { id: 'musique', label: 'Musique', code: 'MUSC', accent: 'violet', icon: 'wave', count: 6, soon: false,
    blurb: 'Écoute sans pub, hors-ligne et Hi-Fi.' },
  { id: 'social', label: 'Social', code: 'SOCL', accent: 'magenta', icon: 'spark', count: 6, soon: false,
    blurb: 'Boosts, rencontres et communautés.' },
  { id: 'gaming', label: 'Gaming', code: 'GAME', accent: 'indigo', icon: 'pad', count: 5, soon: false,
    blurb: 'Abonnements, jeux et outils.' },
  { id: 'creation', label: 'Création', code: 'CREA', accent: 'cyan', icon: 'pen', count: 0, soon: true,
    blurb: 'Design, montage et outils créatifs.' },
  { id: 'productivite', label: 'Productivité', code: 'PROD', accent: 'blue', icon: 'grid', count: 0, soon: true,
    blurb: 'Bureautique et collaboration.' },
  { id: 'ia', label: 'Intelligence artificielle', code: 'AI', accent: 'violet', icon: 'chip', count: 0, soon: true,
    blurb: 'Assistants et modèles génératifs.' },
];

let _n = 0;
const P = (o) => {
  _n += 1;
  return {
    currency: 'EUR',
    regions: 'Union européenne',
    stock: 'in_stock',
    clearance: 'PRIVÉ',
    warranty: 'Garantie remplacement pendant toute la durée',
    support: 'Support humain 7j/7, réponse < 2 h',
    badges: [],
    features: [],
    popular: false,
    offer: false,
    ...o,
    dossier: 'RH-' + String(_n).padStart(3, '0'),
    image: `/products/${o.slug}.webp`,
  };
};

export const products = [
  // ---------- STREAMING ----------
  P({ slug: 'netflix-profile', name: 'Netflix', variant: 'Profil privé', brand: 'Netflix',
    category: 'streaming', clearance: 'SEMI-PRIVÉ', tagline: 'Profil dédié 4K Ultra HD, multi-écrans.',
    features: ['4K Ultra HD', 'Multi-écrans', 'Profils'],
    access: 'Profil privé dédié', duration: '1 mois', delivery: 'Livraison 30 min–24 h',
    price: 49, platforms: ['Web', 'TV', 'Mobile'], requirements: 'Appareil compatible Netflix',
    limitations: 'Un foyer par profil. Pas de changement de mot de passe.',
    badges: ['populaire'], popular: true }),
  P({ slug: 'disney-plus', name: 'Disney+', variant: 'Accès privé', brand: 'Disney',
    category: 'streaming', clearance: 'SEMI-PRIVÉ', tagline: 'Disney, Pixar, Marvel, Star Wars — 4K UHD.',
    features: ['4K UHD', 'GroupWatch', 'Multi-écrans'],
    access: 'Accès privé géré', duration: '1 mois', delivery: 'Livraison 30 min–24 h',
    price: 49, platforms: ['Web', 'TV', 'Mobile'], requirements: 'Compte Disney+ compatible',
    limitations: 'GroupWatch selon disponibilité.', badges: ['populaire'], popular: true }),
  P({ slug: 'max-tnt-sports', name: 'Max UK + TNT Sports', variant: 'Profil', brand: 'Max',
    category: 'streaming', clearance: 'SEMI-PRIVÉ', tagline: 'Films, séries et sport en direct — Full HD/4K.',
    features: ['Films & Séries', 'Sport en direct', 'Full HD/4K'],
    access: 'Profil privé dédié', duration: '1 mois', delivery: 'Livraison 30 min–24 h',
    price: 49, platforms: ['Web', 'TV', 'Mobile'], requirements: 'Compte Max compatible',
    limitations: 'Événements sportifs soumis aux droits régionaux.',
    badges: ['populaire', 'nouveau'], popular: true }),
  P({ slug: 'paramount-showtime', name: 'Paramount+ with Showtime', variant: 'USA', brand: 'Paramount',
    category: 'streaming', clearance: 'PRIVÉ', tagline: 'Films, séries, shows et live TV — Full HD/4K.',
    features: ['Films & Séries', 'Showtime inclus', 'Full HD/4K'],
    access: 'Accès privé géré', duration: '1 mois', delivery: 'Livraison 30 min–24 h',
    price: 49, platforms: ['Web', 'TV', 'Mobile'], requirements: 'Compte Paramount+ compatible',
    limitations: 'Catalogue région États-Unis.', badges: ['promo'], offer: true }),
  P({ slug: 'apple-tv-plus', name: 'Apple TV+', variant: 'Accès privé', brand: 'Apple',
    category: 'streaming', clearance: 'PRIVÉ', tagline: 'Apple Originals en 4K HDR, multi-appareils.',
    features: ['Apple Originals', '4K HDR', 'Multi-appareils'],
    access: 'Accès privé géré', duration: '1 mois', delivery: 'Livraison 30 min–24 h',
    price: 49, platforms: ['Web', 'TV', 'Mobile'], requirements: 'Identifiant Apple compatible',
    limitations: 'Streaming personnel, usage non commercial.', badges: ['promo'], offer: true }),
  P({ slug: 'crunchyroll', name: 'Crunchyroll', variant: 'Mega Fan', brand: 'Crunchyroll',
    category: 'streaming', clearance: 'PRIVÉ', tagline: 'Anime en HD, simulcasts, multi-écrans.',
    features: ['Anime HD', 'Simulcasts', 'Multi-écrans'],
    access: 'Accès privé géré', duration: '1 mois', delivery: 'Livraison 30 min–24 h',
    price: 49, platforms: ['Web', 'Mobile', 'TV'], requirements: 'Compte Crunchyroll',
    limitations: 'Simulcasts selon calendrier des studios.', badges: ['promo'], offer: true }),
  P({ slug: 'directv-stream', name: 'DirecTV Stream', variant: 'Accès privé', brand: 'DirecTV',
    category: 'streaming', clearance: 'PRIVÉ', tagline: 'Chaînes en direct, Cloud DVR, multi-écrans.',
    features: ['Chaînes live', 'Cloud DVR', 'Multi-écrans'],
    access: 'Accès privé géré', duration: '1 mois', delivery: 'Livraison 30 min–24 h',
    price: 49, platforms: ['Web', 'TV'], requirements: 'Compte compatible',
    limitations: 'Chaînes soumises aux droits régionaux.' }),
  P({ slug: 'discovery-plus', name: 'discovery+', variant: 'Accès privé', brand: 'Discovery',
    category: 'streaming', clearance: 'PRIVÉ', tagline: 'Docs exclusifs en 4K UHD, tous vos écrans.',
    features: ['Docs exclusifs', '4K UHD', 'Tous écrans'],
    access: 'Accès privé géré', duration: '1 mois', delivery: 'Livraison 30 min–24 h',
    price: 49, platforms: ['Web', 'TV', 'Mobile'], requirements: 'Compte discovery+',
    limitations: 'Catalogue variable selon région.' }),
  P({ slug: 'starz', name: 'Starz', variant: 'Accès privé', brand: 'Starz',
    category: 'streaming', clearance: 'PRIVÉ', tagline: 'Cinéma et séries en HD/Full HD, multi-appareils.',
    features: ['Cinéma & séries', 'HD/Full HD', 'Multi-appareils'],
    access: 'Accès privé sécurisé', duration: '1 mois', delivery: 'Livraison 30 min–24 h',
    price: 49, platforms: ['Web', 'TV', 'Mobile'], requirements: 'Compte Starz',
    limitations: 'Usage personnel.' }),
  P({ slug: 'slingtv', name: 'SlingTV', variant: 'Accès privé', brand: 'Sling',
    category: 'streaming', clearance: 'PRIVÉ', tagline: 'Chaînes à la carte, flexible et économique.',
    features: ['Chaînes à la carte', 'HD/Full HD', 'Cloud DVR'],
    access: 'Accès privé géré', duration: '1 mois', delivery: 'Livraison 30 min–24 h',
    price: 49, platforms: ['Web', 'TV', 'Mobile'], requirements: 'Compte Sling',
    limitations: 'Bouquets soumis à disponibilité.' }),

  // ---------- SPORT ----------
  P({ slug: 'espn-plus', name: 'ESPN+', variant: 'Accès privé', brand: 'ESPN',
    category: 'sport', clearance: 'SEMI-PRIVÉ', tagline: 'Sports en direct, exclusivités, multi-appareils.',
    features: ['Sport live', 'Exclusivités', 'Multi-appareils'],
    access: 'Accès privé géré', duration: '1 mois', delivery: 'Livraison 30 min–24 h',
    price: 49, platforms: ['Web', 'Mobile', 'TV'], requirements: 'Compte ESPN',
    limitations: 'Événements soumis aux droits régionaux.', badges: ['populaire'], popular: true }),
  P({ slug: 'f1tv-profile', name: 'F1 TV', variant: 'Profil Pro', brand: 'Formula 1',
    category: 'sport', clearance: 'SEMI-PRIVÉ', tagline: 'Courses en direct, caméras embarquées, replays.',
    features: ['Courses live', 'Caméras embarquées', 'Replays'],
    access: 'Profil privé dédié', duration: '1 mois', delivery: 'Livraison 30 min–24 h',
    price: 49, platforms: ['Web', 'Mobile', 'TV'], requirements: 'Compte F1 TV Pro',
    limitations: 'Direct soumis aux restrictions géographiques.', badges: ['nouveau'] }),
  P({ slug: 'ufc-fight-pass', name: 'UFC Fight Pass', variant: 'Accès complet', brand: 'UFC',
    category: 'sport', clearance: 'COMPLET', tagline: 'Tous les combats en direct & replay, jusqu\'à 4K.',
    features: ['Combats live', 'Jusqu’à 4K', 'Replay'],
    access: 'Accès privé complet', duration: '1 mois', delivery: 'Livraison 30 min–24 h',
    price: 49, platforms: ['Web', 'Mobile', 'TV'], requirements: 'Compte UFC Fight Pass',
    limitations: 'Certains directs en PPV non inclus.' }),

  // ---------- MUSIQUE ----------
  P({ slug: 'spotify-premium', name: 'Spotify', variant: 'Premium', brand: 'Spotify',
    category: 'musique', clearance: 'PRIVÉ', tagline: 'Musique sans pub, hors-ligne, qualité élevée.',
    features: ['Sans pub', 'Hors-ligne', 'Qualité élevée'],
    access: 'Accès privé géré', duration: '1 mois', delivery: 'Livraison 30 min–24 h',
    price: 49, platforms: ['Web', 'Mobile', 'Desktop'], requirements: 'Compte Spotify',
    limitations: 'Un utilisateur par accès.', badges: ['populaire'], popular: true }),
  P({ slug: 'youtube-premium-music', name: 'YouTube Premium + Music', variant: '', brand: 'YouTube',
    category: 'musique', clearance: 'PRIVÉ', tagline: 'Sans pub, arrière-plan et YouTube Music inclus.',
    features: ['Sans pub', 'Arrière-plan', 'Music inclus'],
    access: 'Accès privé géré', duration: '1 mois', delivery: 'Livraison 30 min–24 h',
    price: 49, platforms: ['Web', 'Mobile', 'TV'], requirements: 'Compte Google',
    limitations: 'Usage personnel.', badges: ['populaire'], popular: true }),
  P({ slug: 'youtube-music', name: 'YouTube Music', variant: 'Only', brand: 'YouTube',
    category: 'musique', clearance: 'PRIVÉ', tagline: 'Musique sans pub, hors-ligne, arrière-plan.',
    features: ['Sans pub', 'Hors-ligne', 'Arrière-plan'],
    access: 'Accès privé géré', duration: '1 mois', delivery: 'Livraison 30 min–24 h',
    price: 49, platforms: ['Web', 'Mobile'], requirements: 'Compte Google',
    limitations: 'Audio uniquement.' }),
  P({ slug: 'deezer-premium', name: 'Deezer', variant: 'Premium', brand: 'Deezer',
    category: 'musique', clearance: 'PRIVÉ', tagline: 'Sans pub, téléchargements illimités, HiFi.',
    features: ['Sans pub', 'Téléch. illimités', 'HiFi'],
    access: 'Accès privé géré', duration: '1 mois', delivery: 'Livraison 30 min–24 h',
    price: 49, platforms: ['Web', 'Mobile', 'Desktop'], requirements: 'Compte Deezer',
    limitations: 'Un utilisateur par accès.', badges: ['promo'], offer: true }),
  P({ slug: 'tidal-hifi', name: 'Tidal', variant: 'Hi-Fi', brand: 'Tidal',
    category: 'musique', clearance: 'PRIVÉ', tagline: 'Son haute fidélité, masters, expérience premium.',
    features: ['Hi-Fi / Master', 'Qualité audio', 'Support dédié'],
    access: 'Accès privé dédié', duration: '1 mois', delivery: 'Livraison 30 min–24 h',
    price: 49, platforms: ['Web', 'Mobile', 'Desktop'], requirements: 'Compte Tidal',
    limitations: 'Qualité master selon catalogue.' }),
  P({ slug: 'brain-fm', name: 'Brain.FM', variant: 'Focus', brand: 'Brain.FM',
    category: 'musique', clearance: 'PRIVÉ', tagline: 'Musique pour la concentration, hors-ligne.',
    features: ['Focus', 'Science du son', 'Hors-ligne'],
    access: 'Accès privé géré', duration: '1 mois', delivery: 'Livraison 30 min–24 h',
    price: 49, platforms: ['Web', 'Mobile'], requirements: 'Compte Brain.FM',
    limitations: 'Usage personnel.' }),

  // ---------- SOCIAL ----------
  P({ slug: 'discord-nitro', name: 'Discord Nitro', variant: '', brand: 'Discord',
    category: 'social', clearance: 'PRIVÉ', tagline: 'Boosts, emojis, upload HD et perks complets.',
    features: ['Boosts', 'Upload HD', 'Emojis'],
    access: 'Activation sur votre compte', duration: '1 mois', delivery: 'Livraison 30 min–24 h',
    price: 49, platforms: ['Web', 'Mobile', 'Desktop'], requirements: 'Compte Discord',
    limitations: 'Un compte par activation.', badges: ['populaire'], popular: true }),
  P({ slug: 'snapchat-plus', name: 'Snapchat+', variant: '', brand: 'Snapchat',
    category: 'social', clearance: 'PRIVÉ', tagline: 'Fonctions exclusives et badges premium.',
    features: ['Fonctions exclu.', 'Badges', 'Priorité'],
    access: 'Activation sur votre compte', duration: '1 mois', delivery: 'Livraison 30 min–24 h',
    price: 49, platforms: ['Mobile'], requirements: 'Compte Snapchat',
    limitations: 'Un compte par activation.' }),
  P({ slug: 'tinder-gold', name: 'Tinder Gold', variant: '', brand: 'Tinder',
    category: 'social', clearance: 'PRIVÉ', tagline: 'Likes illimités, Boosts et qui vous a liké.',
    features: ['Likes illimités', 'Boosts', 'Qui vous a liké'],
    access: 'Activation sur votre compte', duration: '1 mois', delivery: 'Livraison 30 min–24 h',
    price: 49, platforms: ['Mobile'], requirements: 'Compte Tinder',
    limitations: 'Un compte par activation.', badges: ['promo'], offer: true }),
  P({ slug: 'tinder-platinum', name: 'Tinder Platinum', variant: '', brand: 'Tinder',
    category: 'social', clearance: 'PRIVÉ', tagline: 'Messages avant match, priorité des likes.',
    features: ['Messages avant match', 'Priorité likes', 'Contrôle profil'],
    access: 'Activation sur votre compte', duration: '1 mois', delivery: 'Livraison 30 min–24 h',
    price: 49, platforms: ['Mobile'], requirements: 'Compte Tinder',
    limitations: 'Un compte par activation.' }),
  P({ slug: 'badoo', name: 'Badoo', variant: 'Premium', brand: 'Badoo',
    category: 'social', clearance: 'PRIVÉ', tagline: 'Compte privé sécurisé, multi-appareils.',
    features: ['Compte sécurisé', 'Multi-appareils', 'Support 7/7'],
    access: 'Activation sur votre compte', duration: '1 mois', delivery: 'Livraison 30 min–24 h',
    price: 49, platforms: ['Mobile', 'Web'], requirements: 'Compte Badoo',
    limitations: 'Un compte par activation.' }),
  P({ slug: 'zoom', name: 'Zoom', variant: 'Pro', brand: 'Zoom',
    category: 'social', clearance: 'PRIVÉ', tagline: 'Réunions sans limite de durée, cloud.',
    features: ['Sans limite durée', 'Cloud', 'Multi-appareils'],
    access: 'Accès privé géré', duration: '1 mois', delivery: 'Livraison 30 min–24 h',
    price: 49, platforms: ['Web', 'Desktop', 'Mobile'], requirements: 'Compte Zoom',
    limitations: 'Capacité selon plan.' }),

  // ---------- GAMING ----------
  P({ slug: 'playstation-plus', name: 'PlayStation Plus', variant: '', brand: 'Sony',
    category: 'gaming', clearance: 'PRIVÉ', tagline: 'Jeux mensuels, multijoueur en ligne, cloud.',
    features: ['Jeux mensuels', 'Multi en ligne', 'Cloud'],
    access: 'Activation sur votre compte', duration: '1 mois', delivery: 'Livraison 30 min–24 h',
    price: 49, platforms: ['PS5', 'PS4'], requirements: 'Compte PlayStation Network',
    limitations: 'Selon niveau d\'abonnement.', badges: ['populaire'], popular: true }),
  P({ slug: 'nintendo-switch-online', name: 'Nintendo Switch Online', variant: '+ Expansion Pack', brand: 'Nintendo',
    category: 'gaming', clearance: 'PRIVÉ', tagline: 'Jeu en ligne, classiques et Expansion Pack.',
    features: ['Jeu en ligne', 'Classiques', 'Expansion Pack'],
    access: 'Activation sur votre compte', duration: '1 mois', delivery: 'Livraison 30 min–24 h',
    price: 49, platforms: ['Switch'], requirements: 'Compte Nintendo',
    limitations: 'Un compte par activation.', badges: ['promo'], offer: true }),
  P({ slug: 'steam-games', name: 'Steam', variant: 'Jeux sélectionnés', brand: 'Steam',
    category: 'gaming', clearance: 'SEMI-PRIVÉ', tagline: 'Clés et accès pour une sélection de jeux PC.',
    features: ['Clé officielle', 'PC', 'Région précisée'],
    access: 'Clé d\'activation', duration: 'Permanent', delivery: 'Livraison 30 min–24 h',
    price: 49, platforms: ['PC'], requirements: 'Compte Steam',
    limitations: 'Titre et région précisés sur la fiche.' }),
  P({ slug: 'wemod', name: 'WeMod', variant: 'Pro', brand: 'WeMod',
    category: 'gaming', clearance: 'SEMI-PRIVÉ', tagline: 'Options solo pour vos jeux PC, mises à jour.',
    features: ['Options solo', 'Mises à jour', 'PC'],
    access: 'Accès privé géré', duration: '1 mois', delivery: 'Livraison 30 min–24 h',
    price: 49, platforms: ['PC'], requirements: 'Application WeMod',
    limitations: 'Solo uniquement, pas de multijoueur.' }),
  P({ slug: 'geoguessr', name: 'GeoGuessr', variant: 'Pro', brand: 'GeoGuessr',
    category: 'gaming', clearance: 'PRIVÉ', tagline: 'Toutes les cartes et modes de jeu débloqués.',
    features: ['Toutes cartes', 'Tous modes', 'Web'],
    access: 'Accès privé géré', duration: '1 mois', delivery: 'Livraison 30 min–24 h',
    price: 49, platforms: ['Web'], requirements: 'Compte GeoGuessr',
    limitations: 'Usage personnel.' }),
];

export const popularProducts = products.filter((p) => p.popular);
export const offerProducts = products.filter((p) => p.offer);
export const productsByCategory = (id) => products.filter((p) => p.category === id);
export const activeCategories = categories.filter((c) => !c.soon);

export const discoveries = [
  { id: 'free', label: 'Plateformes gratuites', code: 'FREE-NET', accent: 'violet', icon: 'gift',
    blurb: 'Des services réellement gratuits, vérifiés et sans piège.',
    items: [
      { name: 'FreeTube', desc: 'Client YouTube libre, sans pub ni tracking.', tag: 'Vidéo', url: 'https://freetubeapp.io', author: 'Opérateur', verifiedAt: '12.07.2026' },
      { name: 'Jellyfin', desc: 'Média-serveur open-source auto-hébergé.', tag: 'Média', url: 'https://jellyfin.org', author: 'Vega', verifiedAt: '09.07.2026' },
      { name: 'Spotube', desc: 'Écoute de musique open-source.', tag: 'Musique', url: 'https://spotube.krtirtho.dev', author: 'Echo', verifiedAt: '05.07.2026' },
    ] },
  { id: 'alternatives', label: 'Alternatives', code: 'ALT-SIG', accent: 'magenta', icon: 'switch',
    blurb: 'Des remplaçants crédibles à des services payants populaires.',
    items: [
      { name: 'Proton', desc: 'Alternative privée à la suite Google.', replaces: 'Google', tag: 'Privé', url: 'https://proton.me', author: 'Kilo', verifiedAt: '11.07.2026' },
      { name: 'Immich', desc: 'Photos auto-hébergées, comme Google Photos.', replaces: 'Google Photos', tag: 'Photos', url: 'https://immich.app', author: 'Opérateur', verifiedAt: '20.07.2026' },
      { name: 'LibreOffice', desc: 'Bureautique complète et gratuite.', replaces: 'Microsoft 365', tag: 'Bureau', url: 'https://www.libreoffice.org', author: 'Atlas', verifiedAt: '02.07.2026' },
    ] },
];

/* ------------------------------------------------------------------
   Découvertes — helpers dérivés des données réelles.
   Aucun compteur inventé : tout est calculé sur `discoveries`.
   ------------------------------------------------------------------ */

/** Toutes les découvertes, à plat, avec leur famille. */
export const allDiscoveries = discoveries.flatMap((f) =>
  f.items.map((it) => ({ ...it, family: f.id, familyLabel: f.label, accent: f.accent })),
);

/** Une famille par identifiant ('free' | 'alternatives'). */
export const discoveryFamily = (id) => discoveries.find((f) => f.id === id);

/** Découvertes d'une famille, à plat. */
export const discoveriesOf = (id) => allDiscoveries.filter((d) => d.family === id);

/** Contributeurs distincts, tels qu'enregistrés dans les découvertes publiées. */
export const contributors = [...new Set(allDiscoveries.map((d) => d.author))].sort();

/** Besoins couverts, dérivés des tags réels des découvertes. */
export const discoveryTags = [...new Set(allDiscoveries.map((d) => d.tag))].sort();

/** Découvertes triées par date de vérification (jj.mm.aaaa), la plus récente d'abord. */
const toTime = (d) => {
  const [dd, mm, yyyy] = String(d.verifiedAt || '').split('.');
  return new Date(`${yyyy}-${mm}-${dd}`).getTime() || 0;
};
export const recentlyVerified = [...allDiscoveries].sort((a, b) => toTime(b) - toTime(a));

/* ------------------------------------------------------------------
   Repères de plateforme.
   Uniquement des valeurs factuelles ou calculées — pas de statut,
   d'uptime, de compteur d'utilisateurs ni d'horodatage simulé.
   ------------------------------------------------------------------ */
export const platform = {
  station: 'FIELD STATION 01',
  /** Nombre de découvertes publiées (calculé). */
  published: allDiscoveries.length,
  /** Nombre de familles du Discovery Hub (calculé). */
  families: discoveries.length,
  /** Nombre de contributeurs distincts (calculé). */
  contributors: contributors.length,
  /** Délai de livraison annoncé — information commerciale, réservée au shop. */
  shopDeliveryEta: '30 min–24 h',
};
