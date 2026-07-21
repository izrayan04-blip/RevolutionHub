---
paths:
  - "lib/**/*"
  - "src/lib/**/*"
  - "server/**/*"
  - "src/server/**/*"
  - "supabase/**/*"
  - "db/**/*"
  - "prisma/**/*"
  - "api/**/*"
  - "src/api/**/*"
---

# Données et serveur RevolutionHub
- Validation serveur systématique.
- Aucune confiance dans les prix ou statuts envoyés par le client.
- Migrations versionnées et opérations idempotentes.
- Aucun secret ou identifiant digital dans les logs.
- Séparer données publiques, données fournisseur et secrets.
- Toute publication produit ou découverte passe par son statut de validation.
