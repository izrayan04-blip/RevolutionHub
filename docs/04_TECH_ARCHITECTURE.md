# Architecture technique recommandée

## Principe
Adapter l’architecture à l’existant. Ne pas réinitialiser un dépôt fonctionnel.

## Stack par défaut pour un projet neuf
- Next.js App Router
- TypeScript strict
- Tailwind CSS
- composants accessibles inspirés de shadcn/ui
- Motion pour les animations ciblées
- PostgreSQL + Supabase pour données, authentification et stockage
- couche de paiement abstraite
- déploiement Vercel
- gestion d’images optimisée

Utiliser les dernières versions stables compatibles, sans versions `latest` flottantes dans le lockfile.

## Paiement
Ne brancher aucun prestataire avant validation de l’activité et du catalogue par le prestataire concerné.
Prévoir une interface :
- `PaymentProvider`
- création de session
- webhook vérifié
- statut de paiement idempotent
- remboursement
- journal d’événements

Le choix final peut être Stripe, Mollie ou autre selon acceptation, pays et moyens requis.

## Domaines
- catalogue
- checkout
- fulfillment
- account
- discovery
- moderation
- support
- content
- admin
- analytics

## Frontend
- Server Components par défaut.
- Client Components isolés pour filtres, panier, recherche, motion et formulaires.
- URL comme source des filtres partageables.
- cache et revalidation explicites.
- skeletons uniquement si utiles.
- `prefers-reduced-motion` respecté.

## Données
- Validation avec schémas partagés.
- Migrations versionnées.
- Row Level Security si Supabase.
- Admin séparé des routes publiques.
- Journal de modération et changements de prix.
- Soft delete pour produits et découvertes.

## Recherche
MVP : recherche PostgreSQL ou index simple.
Évolution : moteur dédié uniquement si volume et pertinence le justifient.

## Analytics
Événements minimaux :
- search_used
- category_viewed
- product_viewed
- add_to_cart
- checkout_started
- purchase_completed
- discovery_viewed
- discovery_submitted

Aucune donnée sensible dans les payloads.

## Performance
Cibles :
- LCP < 2,5 s sur mobile moyen
- CLS < 0,1
- interaction fluide
- JS client limité
- aucune animation lourde au-dessus de la ligne de flottaison
- images avec tailles et formats adaptés

## Tests
- unitaires : règles prix/statut/validation
- intégration : paiement/webhook/fulfillment/modération
- e2e : recherche → produit → panier → checkout
- accessibilité : navigation clavier, labels, contrastes, réduction motion
