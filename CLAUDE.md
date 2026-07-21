# RevolutionHub — instructions permanentes

## Mission
Construire RevolutionHub : marketplace d’accès digitaux orientée achat rapide, enrichie par un Discovery Hub communautaire.
Priorités : 1) trouver et acheter vite, 2) inspirer confiance, 3) revenir pour découvrir et partager.

## Source de vérité
Ne lis pas toute la documentation par défaut.
- Vision produit : `docs/00_PROJECT_SOURCE.md`
- Marque/UI : `docs/01_BRAND_AND_DESIGN.md`
- Architecture UX : `docs/02_IA_AND_UX.md`
- Catalogue/contenu : `docs/03_COMMERCE_AND_CONTENT.md`
- Architecture technique : `docs/04_TECH_ARCHITECTURE.md`
- Confiance/conformité : `docs/05_COMPLIANCE_AND_TRUST.md`
- Roadmap : `docs/06_ROADMAP.md`
- État courant : `docs/PROJECT_STATE.md`
- Références d’interaction : `docs/07_INTERACTION_REFERENCES.md`

Lis uniquement les fichiers utiles à la tâche. N’importe jamais ces documents ici : cela augmenterait le contexte de chaque session.

## Produit non négociable
- L’accueil privilégie l’accès immédiat au shop.
- Le Discovery Hub contient seulement :
  - Plateformes gratuites
  - Alternatives
- Les découvertes communautaires sont modérées avant publication.
- Ne jamais présenter une offre comme officielle, légale ou autorisée sans preuve fournie.
- Ne jamais concevoir de flux facilitant comptes volés, contournement, fraude, piratage ou violation manifeste des conditions d’un service.
- Chaque produit doit afficher précisément : nature de l’accès, durée, livraison, compatibilité, restrictions, garantie et support.

## Direction artistique et références
- Premium sombre, laboratoire digital, jeux de lumière cyan/bleu/violet/magenta.
- L’ambiance est celle d’un **centre de renseignement fictif / field station**, jamais une imitation officielle de la CIA : aucun logo, sceau, uniforme, nom de domaine ou message laissant croire à une affiliation réelle.
- `limitless.store/shop` sert uniquement de référence de **catalogue orienté achat rapide** : catégories lisibles, produits immédiatement visibles, prix et conditions accessibles. Ne copier ni textes, ni visuels, ni mise en page.
- `keseysignal.2advanced.com` sert uniquement de référence d’**immersion et d’interaction** : terminal sécurisé, signaux, couches techniques, profondeur, micro-réactions, navigation scénarisée et sensation d’enquête. Ne copier aucun asset, texte, énigme ou écran.
- Équilibre visuel global : 55 % e-commerce clair, 30 % laboratoire interactif, 15 % spectaculaire.
- Le visiteur doit pouvoir chercher et ouvrir le shop immédiatement, même pendant les effets.
- Mobile-first, contraste accessible, navigation clavier et `prefers-reduced-motion` obligatoires.

## Système d’interaction
- Concevoir RevolutionHub comme un **Command Center digital** vivant, pas comme une grille statique.
- Autorisés : démarrage terminal très court et skippable, curseur lumineux, profondeur/parallaxe légère, scan lines discrètes, panneaux qui se déploient, cartes avec tilt mesuré, boutons magnétiques, transitions de filtres, quick view, compteurs réels, statut système, command palette et microcopies techniques.
- Son uniquement sur action explicite, avec bouton ON/OFF persistant ; jamais d’autoplay sonore.
- Les effets doivent guider vers recherche, produit, panier ou découverte. Aucun effet décoratif ne doit bloquer un CTA.
- Une seule scène lourde maximum au-dessus de la ligne de flottaison. Préférer CSS et Motion ; utiliser GSAP seulement pour une timeline complexe, WebGL seulement si le bénéfice visuel est net.
- Cibles : 60 fps sur appareil correct, LCP < 2,5 s, CLS < 0,1, aucune longue intro, aucun scroll hijacking.
- Chaque interaction hover doit avoir un équivalent tactile et clavier.
- Prévoir une version allégée automatique sur mobile peu puissant et en réduction d’animations.

## Méthode de travail
1. Inspecter l’existant avant de proposer ou créer.
2. Pour une tâche > 2 fichiers, donner un plan bref puis implémenter sans attendre, sauf blocage réel.
3. Réutiliser les composants et tokens existants.
4. Modifier le minimum nécessaire. Ne pas réécrire un fichier stable sans raison.
5. Ne pas ajouter de dépendance sans expliquer sa valeur et vérifier qu’une solution existante ne suffit pas.
6. Après modification : typecheck, lint, tests pertinents et build si raisonnable.
7. Vérifier visuellement les pages modifiées si les outils le permettent.
8. Mettre à jour `docs/PROJECT_STATE.md` en 3 à 7 lignes utiles.

## Discipline tokens/contexte
- Commencer par `git status`, l’arborescence ciblée et les fichiers directement concernés.
- Utiliser recherche/glob avant lecture complète.
- Lire des plages ciblées dans les gros fichiers.
- Grouper les lectures indépendantes.
- Ne pas relire des fichiers inchangés dans la même session.
- Ne pas recopier les spécifications dans les réponses : citer leur chemin.
- Réponses courtes : plan <= 8 points ; bilan <= 10 lignes.
- Éviter les longues explications de code sauf demande.
- Utiliser les skills du projet pour les procédures répétitives.
- Nettoyer les fichiers temporaires avant de terminer.

## Qualité frontend
- TypeScript strict, composants petits et nommés clairement.
- Préférer le rendu serveur ; utiliser le client uniquement pour l’interactivité nécessaire.
- Aucun texte commercial important codé en dur dans plusieurs composants.
- Pas de couleurs arbitraires hors tokens.
- États complets : chargement, vide, erreur, succès, indisponible.
- Images optimisées, dimensions réservées, aucun déplacement de mise en page évitable.
- Les animations ne doivent pas ralentir l’achat.
- Les effets utilisent des composants isolés et désactivables ; ne pas transformer toute la page en Client Component.
- Toute intro se termine en <= 1,2 s, reste skippable et ne rejoue pas inutilement pendant la session.

## Sécurité et données
- Aucun secret dans le dépôt ou le navigateur.
- Validation serveur de toute donnée externe.
- Prix, stock, statut et droits calculés côté serveur.
- Journaliser les actions d’administration sensibles.
- Collecter le minimum de données personnelles.
- Ne jamais afficher de login, mot de passe ou clé sensible dans les logs, analytics ou URLs.

## Commandes
Déduis les commandes du dépôt (`package.json`, lockfile, README). Si projet neuf, utiliser pnpm.
Avant la fin, exécuter les contrôles disponibles pertinents.

## Skills
- `/rh-design-system` : composants, tokens et direction artistique.
- `/rh-build-page` : construction complète d’une page.
- `/rh-commerce` : catalogue, fiches produits et tunnel.
- `/rh-review` : audit UX, accessibilité, responsive, performance et risques.
