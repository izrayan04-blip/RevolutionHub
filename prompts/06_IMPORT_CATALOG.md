Lis `docs/03_COMMERCE_AND_CONTENT.md`, `docs/05_COMPLIANCE_AND_TRUST.md` et `data/products.example.csv`.

Analyse les données catalogue fournies sans publier automatiquement.
- normalise les champs ;
- détecte les valeurs manquantes et contradictions ;
- classe les offres non vérifiées en `compliance_review` ;
- ne transforme jamais une supposition en fait ;
- génère un rapport compact des lignes prêtes, incomplètes et bloquées ;
- crée un import idempotent avec validation et aperçu avant écriture.

Aucun identifiant, mot de passe ou secret ne doit être importé depuis un CSV public ou committé.
