---
description: Conçoit ou vérifie catalogue, fiches produits, panier, prix, livraison digitale et tunnel RevolutionHub. Utiliser pour tout travail e-commerce ou données produit.
---

# RH Commerce

Lis les sections utiles de :
- `docs/03_COMMERCE_AND_CONTENT.md`
- `docs/05_COMPLIANCE_AND_TRUST.md`

Règles :
1. Séparer données publiques, privées fournisseur et secrets de fulfillment.
2. Valider côté serveur prix, stock, statut et achat.
3. Refuser l’activation publique d’une offre incomplète ou non vérifiée.
4. Afficher nature d’accès, durée, livraison, compatibilité, restrictions, garantie et support.
5. Utiliser des opérations idempotentes pour paiement et fulfillment.
6. Ne jamais journaliser clé, mot de passe ou login.
7. Ne jamais inventer avis, rareté, réduction ou affiliation officielle.
8. Tester les chemins succès, échec, double webhook, rupture et remboursement.

Avant de coder, dire en une phrase quelles données sont réelles et lesquelles sont des fixtures.
