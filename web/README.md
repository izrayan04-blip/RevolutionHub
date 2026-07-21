# RevolutionHub — web

Accueil « Command Center » (Next.js App Router, TypeScript strict).

## Lancer en local
```bash
cd web
pnpm install          # ou npm install / yarn
pnpm dev              # http://localhost:3000
```
Contrôles : `pnpm typecheck`, `pnpm lint`, `pnpm build`.

## Voir l'accueil sans rien installer
Ouvrir `../preview/index.html` dans un navigateur (double-clic).
Le preview reprend le MÊME CSS, les mêmes interactions et les mêmes données que l'app Next.
Le régénérer après modification :
```bash
node scripts/build-preview.mjs
```

## Structure
- `app/page.tsx` — accueil (Server Component) : hero, recherche, catégories, produits populaires, offres, Discovery Hub, réassurance, footer.
- `app/globals.css` — tokens de marque + styles (source unique).
- `components/` — `ProductCard`, `CategoryTile`, `HomeInteractions` (client), `Logo`, `icons`.
- `lib/catalog.js` — catalogue **de démonstration** (source unique) ; `catalog.ts` = typage.
- `lib/interactions.js` — micro-interactions (boot skippable, fond réactif, réseau canvas, tilt, boutons magnétiques, recherche, command palette ⌘K, quick view, panier, son ON/OFF sans autoplay).
- `public/products/` — 30 visuels WebP optimisés.

## Notes
- Données, prix et statuts sont **illustratifs** (marqués « démonstration »). Aucune offre présentée comme officielle.
- Respecte `prefers-reduced-motion`, le clavier, le mobile et bascule en mode allégé sur appareil peu puissant.
- Tailwind non câblé dans cette V1 (CSS custom + tokens) ; il peut être ajouté ensuite sans casser l'existant.
