# Déploiement sur Vercel

L'application Next.js se trouve dans le dossier **`web/`** (et non à la racine du dépôt).
Le point le plus important : **définir « Root Directory » = `web`** sur Vercel.

## Option A — Dashboard Vercel (recommandé)
1. Pousse le projet sur un dépôt Git (GitHub/GitLab/Bitbucket).
   ```bash
   cd RevolutionHub_Claude_Pack
   git init && git add . && git commit -m "RevolutionHub"
   git branch -M main
   git remote add origin <URL_DE_TON_DEPOT>
   git push -u origin main
   ```
2. Sur https://vercel.com → **Add New… → Project** → importe le dépôt.
3. Dans **Configure Project** :
   - **Root Directory** : clique « Edit » et sélectionne **`web`**.
   - Framework Preset : **Next.js** (détecté automatiquement).
   - Build Command / Output : laisser par défaut (`next build`).
   - Aucune variable d'environnement requise pour cette version.
4. **Deploy**. Vercel installe les dépendances, build et met en ligne (URL `*.vercel.app`).

## Option B — Vercel CLI
```bash
cd web
npm i -g vercel      # si pas déjà installé
vercel               # première fois : suit l'assistant (garde web comme racine)
vercel --prod        # déploiement en production
```

## Domaine
Dans Vercel → Project → **Settings → Domains**, ajoute ton domaine et suis les instructions DNS.

## À vérifier avant / après le déploiement
- **Build** : `cd web && pnpm install && pnpm build` en local pour valider (l'environnement de dev ici n'a pas accès à npm).
- **Polices** : `next/font/google` télécharge Exo 2 / Inter / JetBrains Mono au build (Vercel a l'accès réseau nécessaire).
- **Images** : servies depuis `web/public/products/` en WebP via `<img>` (pas de config d'images externe requise).
- **Perf** : le hero WebGL, le loader et les effets se désactivent en `prefers-reduced-motion` et sur mobile peu puissant.

## ⚠️ À corriger pour une vraie production
- **Musique d'ambiance** : actuellement le lecteur YouTube officiel (morceau `gOtNC1BbFaI`), pré-activé (démarre au 1er clic), volume 25 %. En prod il faut un **fichier audio sous licence** (ou un lecteur visible) — un morceau YouTube en fond caché ne respecte pas les CGU YouTube.
- **Discovery / commandes / panier** : données de **démonstration** persistées en `localStorage`. Brancher un backend (modération admin, profils, base de données) et une couche paiement (`PaymentProvider` : Stripe/Mollie) avant toute vente réelle.
- **Marques citées** : appartiennent à leurs propriétaires respectifs ; s'assurer de la conformité légale de l'activité avant mise en ligne commerciale.
