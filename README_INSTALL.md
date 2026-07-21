# Installation du pack Claude — RevolutionHub

## Installation
1. Décompresser ce pack à la racine du dépôt RevolutionHub.
2. Conserver `CLAUDE.md`, `.claude/`, `docs/`, `prompts/` et `data/`.
3. Copier le visuel de référence dans `public/brand/` quand il sera exporté proprement.
4. Ouvrir le dossier du projet dans Claude Code.
5. Exécuter `/context` et vérifier que le `CLAUDE.md` racine est chargé.
6. Coller le contenu de `prompts/00_BOOTSTRAP.md`.

## Pourquoi cette structure économise des tokens
- `CLAUDE.md` reste court et ne contient que les règles permanentes.
- Aucun gros document n’est importé avec `@...`.
- Les documents détaillés sont lus à la demande.
- Les procédures répétitives sont des skills : leur corps n’est chargé que lorsqu’elles sont utilisées.
- `docs/PROJECT_STATE.md` évite de réexpliquer l’avancement à chaque nouvelle session.

## À fournir progressivement
- Catalogue réel et preuves d’approvisionnement.
- Prix, durées, modes de livraison et garanties.
- Moyens de paiement acceptés.
- Logo final en SVG/PNG et visuels produits.
- Mentions légales, identité de l’entreprise et politique de support.

## Conseil d’utilisation
Lancer une nouvelle session Claude pour chaque grande phase. Demander à Claude de lire uniquement le fichier de prompt concerné et les sources qu’il référence.
