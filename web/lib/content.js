// Contenu éditorial partagé (pages secondaires). Démonstration.

export const steps = [
  { n: '01', code: 'SEL', icon: 'search', title: 'Repère ton dossier',
    desc: 'Parcours le shop, filtre par secteur, ouvre l’aperçu. Chaque dossier affiche accès, durée, compatibilité et restrictions.' },
  { n: '02', code: 'PAY', icon: 'shield', title: 'Commande en sécurité',
    desc: 'Paiement chiffré et confirmation instantanée. Aucune donnée sensible stockée dans le navigateur.' },
  { n: '03', code: 'DLV', icon: 'bolt', title: 'Réception rapide',
    desc: 'La plupart des accès sont livrés en 30 min à 24 h, avec des instructions d’activation claires.' },
  { n: '04', code: 'SUP', icon: 'headset', title: 'Garantie & support',
    desc: 'Un souci sur un accès ? Remplacement pendant toute la durée et une équipe humaine 7j/7.' },
];

/** Cycle de vie d'une contribution — process réel de la plateforme. */
export const moderationWorkflow = [
  { code: 'DRAFT', label: 'Brouillon', desc: 'La proposition est rédigée, pas encore envoyée.' },
  { code: 'SENT', label: 'Soumise', desc: 'Envoyée à la modération, en file d’attente.' },
  { code: 'REVIEW', label: 'En révision', desc: 'Un modérateur contrôle le lien officiel, les doublons et les limites annoncées.' },
  { code: 'OK', label: 'Vérifiée', desc: 'Le contrôle est concluant, la date de vérification est enregistrée.' },
  { code: 'LIVE', label: 'Publiée', desc: 'La fiche apparaît dans le hub, créditée à son contributeur.' },
  { code: 'RECHECK', label: 'À revérifier', desc: 'Le service a changé : la fiche repasse en contrôle.' },
  { code: 'ARCH', label: 'Archivée', desc: 'Le service n’est plus disponible ou ne respecte plus les règles.' },
];

/** Règles de contribution — engagements de la plateforme. */
export const communityRules = [
  'Un lien officiel, jamais un miroir ni un lien détourné.',
  'Les limites réelles sont annoncées : compte requis, publicité, pays, appareils.',
  'Aucun accès frauduleux, compte partagé, clé illégale ni contournement.',
  'Pas de doublon : une fiche par service, tenue à jour.',
  'Le contributeur est crédité ; la modération peut refuser en expliquant pourquoi.',
];

export const faqs = [
  { q: 'Est-ce officiel ou affilié aux marques ?', a: 'Non. RevolutionHub est un field station indépendant et fictif. Aucune affiliation, aucun sceau officiel. Chaque offre précise la nature exacte de l’accès.' },
  { q: 'En combien de temps je reçois mon accès ?', a: 'La plupart des dossiers sont livrés en 30 min à 24 h après confirmation. Certains accès manuels peuvent aller jusqu’à 24 h.' },
  { q: 'Que couvre la garantie ?', a: 'Si un accès cesse de fonctionner pendant sa durée, il est remplacé sans frais. Le support t’accompagne jusqu’à résolution.' },
  { q: 'Quels moyens de paiement sont acceptés ?', a: 'Les moyens disponibles s’affichent au checkout. Aucune information de carte n’est conservée par RevolutionHub.' },
  { q: 'Le Discovery Hub, c’est quoi ?', a: 'Un espace communautaire avec deux terminaux : plateformes réellement gratuites et alternatives crédibles, modérées et vérifiées avant publication.' },
  { q: 'Puis-je être remboursé ?', a: 'Oui, selon la politique de remboursement : un accès non livré ou non conforme donne droit à un remplacement ou un remboursement. Voir la page dédiée.' },
];

export const supportChannels = [
  { icon: 'headset', label: 'Chat en direct', desc: 'Réponse en quelques minutes, 7j/7.', cta: 'Ouvrir le chat', accent: 'cyan' },
  { icon: 'mail', label: 'Email', desc: 'support@revolutionhub.demo — réponse < 2 h.', cta: 'Écrire un message', accent: 'blue' },
  { icon: 'grid', label: 'Centre d’aide', desc: 'Guides d’activation et dépannage.', cta: 'Parcourir les guides', accent: 'violet' },
  { icon: 'spark', label: 'Statut système', desc: 'Disponibilité en temps réel des services.', cta: 'Voir le statut', accent: 'magenta' },
];

export const legalDocs = [
  { slug: 'terms', title: 'Conditions d’utilisation', updated: '21.07.2026', code: 'DOC-TERMS',
    intro: 'Ces conditions encadrent l’utilisation de RevolutionHub (démonstration).',
    sections: [
      { h: '1. Objet', p: 'RevolutionHub met en relation des opérateurs avec des accès digitaux. La nature exacte de chaque accès est précisée sur sa fiche. Aucune offre n’est présentée comme officielle sans preuve.' },
      { h: '2. Usage autorisé', p: 'Les accès sont fournis pour un usage personnel et légitime. Toute revente, fraude ou contournement manifeste des conditions d’un service tiers est interdite.' },
      { h: '3. Livraison', p: 'Les délais indiqués sont estimatifs. En cas de non-livraison, un remplacement ou un remboursement est proposé.' },
      { h: '4. Responsabilité', p: 'RevolutionHub s’engage à une obligation de moyens. Les marques citées appartiennent à leurs propriétaires respectifs, sans affiliation.' },
    ] },
  { slug: 'privacy', title: 'Confidentialité', updated: '21.07.2026', code: 'DOC-PRIV',
    intro: 'Nous collectons le minimum de données nécessaires au service.',
    sections: [
      { h: '1. Données collectées', p: 'Email de contact et informations de commande. Aucun mot de passe, clé ou identifiant de paiement n’est conservé côté RevolutionHub.' },
      { h: '2. Finalités', p: 'Livraison des accès, support, garantie et amélioration du service. Analytics minimaux, sans données sensibles.' },
      { h: '3. Partage', p: 'Aucune revente de données. Partage strictement limité à ce qui est nécessaire à l’exécution de la commande.' },
      { h: '4. Tes droits', p: 'Accès, rectification et suppression sur simple demande auprès du support.' },
    ] },
  { slug: 'refund', title: 'Politique de remboursement', updated: '21.07.2026', code: 'DOC-RFND',
    intro: 'La satisfaction et la conformité de l’accès sont prioritaires.',
    sections: [
      { h: '1. Accès non livré', p: 'Non-livraison dans le délai annoncé : remplacement immédiat ou remboursement intégral.' },
      { h: '2. Accès non conforme', p: 'Si l’accès ne correspond pas à la fiche, il est remplacé ou remboursé après vérification.' },
      { h: '3. Exclusions', p: 'Aucun remboursement en cas de non-respect des conditions d’usage (partage de mot de passe, usage interdit).' },
      { h: '4. Délais', p: 'Les remboursements sont traités sous 3 à 5 jours ouvrés sur le moyen de paiement d’origine.' },
    ] },
];

export const legalDoc = (slug) => legalDocs.find((d) => d.slug === slug);

// Démo : commandes du compte
export const demoOrders = [
  { id: 'RH-CMD-2041', product: 'Spotify · Premium', date: '19.07.2026', status: 'Actif', renew: '19.08.2026', price: 49 },
  { id: 'RH-CMD-2033', product: 'Netflix · Profil privé', date: '12.07.2026', status: 'Actif', renew: '12.08.2026', price: 49 },
  { id: 'RH-CMD-1998', product: 'PlayStation Plus', date: '02.07.2026', status: 'Expiré', renew: '—', price: 49 },
];

// Démo : découvertes partagées par l'opérateur courant (profil)
export const demoShares = [
  { name: 'FreeTube', type: 'Plateforme gratuite', url: 'https://freetubeapp.io', desc: 'Client YouTube libre, sans pub.', status: 'Publié', date: '12.07.2026' },
  { name: 'Immich', type: 'Alternative', url: 'https://immich.app', desc: 'Alternative auto-hébergée à Google Photos.', status: 'Publié', date: '20.07.2026' },
  { name: 'Pi-hole', type: 'Plateforme gratuite', url: 'https://pi-hole.net', desc: 'Bloqueur de pub réseau.', status: 'En vérification', date: '21.07.2026' },
];

// Démo : lignes de panier (slugs du catalogue)
export const demoCart = [
  { slug: 'netflix-profile', qty: 1 },
  { slug: 'spotify-premium', qty: 1 },
  { slug: 'discord-nitro', qty: 1 },
];
