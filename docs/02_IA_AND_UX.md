# Architecture de l’information et UX

## Navigation principale
- Accueil
- Shop
- Discovery Hub
  - Plateformes gratuites
  - Alternatives
- Comment ça marche
- Support
- Mon compte
- Panier

Le bouton « Partager une découverte » reste visible dans le Discovery Hub et dans le compte.

## Routes proposées
- `/`
- `/shop`
- `/shop/[category]`
- `/product/[slug]`
- `/discovery`
- `/discovery/free`
- `/discovery/alternatives`
- `/discovery/[slug]`
- `/submit`
- `/how-it-works`
- `/support`
- `/account`
- `/cart`
- `/checkout`
- `/legal/*`

## Accueil
1. Header
2. Hero orienté achat
3. Recherche universelle
4. Catégories
5. Produits populaires
6. Offres du moment
7. Discovery Hub teaser
8. Partager une découverte
9. Comment ça marche
10. Réassurance
11. FAQ courte
12. Footer

### Hero
Titre proposé :
**Tes plateformes préférées. À des tarifs révolutionnaires.**

Sous-titre :
Accède à une sélection d’outils, services et abonnements digitaux avec des conditions claires et un accompagnement humain.

CTA principal : Explorer le shop
CTA secondaire : Voir les offres

## Shop
- Recherche et autocomplétion.
- Catégories visibles.
- Filtres : catégorie, type d’accès, durée, prix, plateforme, disponibilité.
- Tri : populaire, prix, nouveautés, mieux noté.
- Vue grille mobile-first.
- Quick view facultative ; elle ne doit jamais masquer les conditions essentielles.

Catégories initiales proposées :
- Streaming
- Musique
- Création
- Productivité
- VPN et sécurité
- Gaming
- Intelligence artificielle

Ne publier que les catégories réellement alimentées.

## Fiche produit
Ordre :
1. Nom + marque + badges
2. Prix et disponibilité
3. Nature exacte de l’accès
4. Durée
5. Mode et délai de livraison
6. Compatibilité
7. Restrictions importantes
8. CTA
9. Comment ça marche
10. Garantie/remplacement
11. Support
12. Avis vérifiés
13. Produits associés

## Discovery Hub
Seulement deux sections :
1. Plateformes gratuites
2. Alternatives

### Plateformes gratuites
Champs visibles :
- description
- lien officiel
- gratuit / freemium
- compte requis
- publicité éventuelle
- plateformes compatibles
- limites
- date de dernière vérification
- badge vérifié

### Alternatives
Champs visibles :
- alternative à
- gratuit / freemium / payant
- avantages
- limites
- plateformes compatibles
- cas d’usage recommandé
- date de dernière vérification

## Contribution communautaire
Formulaire :
- URL officielle
- nom
- type : plateforme gratuite ou alternative
- service remplacé si alternative
- description
- raison de la recommandation
- captures facultatives
- email du contributeur
- consentement

Workflow :
soumis → analyse automatique basique → modération → vérification → publié/rejeté → révision périodique.

## Recherche universelle
Unifie :
- produits
- catégories
- plateformes gratuites
- alternatives

Les résultats doivent distinguer clairement « Produit », « Gratuit » et « Alternative ».
