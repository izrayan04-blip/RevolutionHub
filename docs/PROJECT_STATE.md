# État du projet

## État actuel
- Projet Next.js scaffolé dans `web/` (App Router, TS strict, sans dépendance superflue).
- Accueil « Command Center » interactif implémenté (`web/app/page.tsx` + `web/components`).
- Tokens de marque en CSS variables (`web/app/globals.css`) ; micro-interactions isolées (`web/lib/interactions.js` : boot skippable, fond réactif, réseau canvas, tilt, boutons magnétiques, recherche universelle, command palette ⌘K, quick view, panier démo, toggle son sans autoplay).
- Catalogue de démonstration unique (`web/lib/catalog.js` + typage `catalog.ts`) : 30 produits réels du pack, 5 catégories alimentées (Streaming, Sport, Musique, Social, Gaming) + 3 « bientôt ».
- 30 visuels produits optimisés en WebP ~760px dans `web/public/products/` (45 Mo → 1,3 Mo).
- Preview autonome zéro-build : `preview/index.html` (généré par `web/scripts/build-preview.mjs`, même CSS/JS/données) — ouvrable directement.
- Accessibilité : skip link, focus visible, aria, respect `prefers-reduced-motion`, version allégée auto, responsive mobile-first.

## Vérifications effectuées
- `node --check` OK sur catalog.js / interactions.js / build-preview.mjs / next.config.mjs.
- Cohérence assets (30 slugs référencés = 30 fichiers) et présence de toutes les sections dans le preview.
- Non vérifié ici : `pnpm install` + build Next et rendu navigateur (registre npm bloqué dans l'environnement, aucun Chrome connecté).

## Refonte identité (v2)
- Identité alignée sur la charte (`brand/reference`) : typo **Exo 2** + JetBrains Mono, logo orbital RH, motto « ACCÉDER · CONNECTER · RÉVOLUTIONNER », palette field-station (void/bleu profond).
- Ambiance « field station confidentielle » (réf. Kesey Signal / gobold, sans copie) : HUD à équerres, dossiers `RH-0xx`, habilitations PRIVÉ/SEMI-PRIVÉ/COMPLET, microcopie `tty/0`, marquee, thermal grid + scanbeam, réseau de connexions.
- **Loader cinématique** OPÉRATEUR plein écran : logs tty, compteur %, barre, flare, skippable (Échap/clic), rejoué 1×/session, désactivé en reduced-motion.
- **Son** : ambiance WebAudio (drone) + SFX (hover/clic/ajout), toggle ON/OFF persistant, OFF par défaut, jamais d'autoplay.
- **Cartes pleine-image + overlays HUD** : les 30 visuels néon en fond (aspect 4/5), code dossier + habilitation en haut, prix + features + Ajouter/aperçu en bas, tilt + scan au survol.
- Pages : accueil refondu, `/shop`, `/shop/[category]`, `/product/[slug]` (fiche dossier + associés), `/discovery`, `not-found`. Chrome partagé (`components/Chrome.tsx`).

## Vérifications
- `node --check` OK (interactions.js, catalog.js, build-preview.mjs) ; preview régénéré ; 30 visuels référencés.
- Non vérifié ici : `pnpm install` + build Next + rendu navigateur (npm bloqué dans l'environnement ; aucun Chrome connecté pour capture).

## Site complet (v3)
- Pages livrées : accueil, `/shop`, `/shop/[category]`, `/product/[slug]`, `/discovery`, `/how-it-works`, `/support`, `/account`, `/cart`, `/checkout`, `/legal/[slug]` (terms/privacy/refund), `not-found`. Nav + footer reliés.
- Contenu partagé `lib/content.js` (+ `.ts`) : étapes, FAQ, canaux support, documents légaux, commandes/panier démo.
- Checkout : formulaire de démonstration, aucun champ carte, aucun paiement traité, mentions claires ; conforme aux garde-fous (usage légitime, pas d'offre « officielle » sans preuve).
- Audit WCAG 2.1 AA + design-critique passés sur le rendu live : contraste indigo corrigé (6,48:1), micro-typos agrandies, focus-trap des modales, `aria-current`, prix sur une ligne.
- Preview autonome étendu : 12 pages générées dans `preview/` par `web/scripts/build-preview.mjs`, inter-navigables, servies en local.

## Vérifié en direct (Chrome)
- 12 pages rendues et contrôlées, 0 erreur console. Command palette ⌘K, quick-view dossier, cartes, filtres, formulaires OK.
- Reste non vérifié ici : `pnpm install` + build Next (npm bloqué dans l'environnement) — à lancer en local.

## Couche d'effets (v4)
- Son : SFX toujours actifs (dès le 1er geste), le bouton ne contrôle QUE la musique d'ambiance (jamais d'autoplay). Marquee ralenti (64s).
- Scroll-reveal (IntersectionObserver + stagger, gate `body.rh-js`, repli reduced-motion/no-JS), parallaxe multi-couches au scroll, décryptage terminal des titres en texte simple (préserve les titres à balises/dégradé).
- Menu plein écran immersif (`data-menu`) : liens numérotés animés, tuiles secteurs, panneau statut ; focus-trap, Esc, scroll lock, SFX.
- Transition wipe entre pages (`data-transition`) : recouvrement au clic interne + révélation à l'arrivée via sessionStorage ; reduced-motion = navigation directe.
- Hero WebGL signature (shader GLSL réactif au pointeur), repli automatique sur le réseau canvas si WebGL indispo / reduced-motion / lite. Réseau + scanlines conservés par-dessus.
- Vérifié en direct (Chrome) : hero WebGL, reveal, menu, transitions, dégradé du titre — 0 erreur console, WebGL stable.

## Son + Discovery utilisable (v5)
- Son : ajout d'un SFX de clic distinct (tick), tous les autres SFX conservés. Rappel : SFX toujours actifs, bouton = musique seule.
- Discovery cliquable : chaque plateforme/alternative pointe vers son site officiel (`url`, nouvel onglet), attribution auteur (`author`) affichée et liée au profil.
- Flux « Partager une découverte » (démo, sans backend) : modale de soumission (`data-submit`), file de modération locale (localStorage `rh-shares`, statut « En vérification »), toast, rendu dans « Tes propositions » (Discovery) et « Mes découvertes partagées » (profil). Publiées = seed `demoShares` attribuées à l'opérateur. Validation JS (URL auto-préfixée), `novalidate`.
- Vérifié en Chrome : soumission bout-en-bout (Nextcloud → EN VÉRIFICATION sur le profil), liens sortants, attribution, sons.

## Polish (v6)
- SFX de clic distinct ajouté. Discovery : signaux numérotés (compteur CSS), hover (fond accent, glissement, flèche, halo tag), terminaux plus vivants.
- Panier : bouton « Retirer » lisible (`.rh-remove`, ✕ icône) et **fonctionnel** (retire la ligne + recalcule sous-total/total + compteur, état vide géré).
- Musique d'ambiance = lecteur officiel **YouTube** (IFrame API, id `gOtNC1BbFaI`) piloté par le bouton son, jamais autoplay, repli synth si indispo. Vérifié en Chrome (iframe créée/pilotée).
  - ⚠️ PROD : remplacer par un **fichier audio sous licence** (ou lecteur visible). Un morceau YouTube en fond caché ne respecte pas les CGU YouTube — usage démo uniquement.

## Finalisation (v7)
- Musique pré-activée par défaut (bouton ON au chargement, démarre au 1er geste), volume 25 %.
- « Offres du moment » : carrousel défilant vers la droite en continu (`.rh-offers-marquee`, 52s), pause au survol, masque bords, figé en reduced-motion, doublons `aria-hidden`.
- Guide Vercel : `web/DEPLOY.md`. **Root Directory = `web`** sur Vercel. Aucune variable d'env requise.

## À brancher plus tard (backend réel)
- Modération admin réelle (statuts, publication), profils multi-utilisateurs, persistance serveur des découvertes et commandes, `PaymentProvider`.
- Régénérer les ~9 visuels « carte complète » en version logo-seul.

## Prochaine décision
`cd web && pnpm install && pnpm dev` pour valider le build Next réel.

## Inconnues
- catalogue final ;
- stack existante ;
- paiement ;
- identité juridique ;
- politique de livraison/support ;
- logo vectoriel final.
