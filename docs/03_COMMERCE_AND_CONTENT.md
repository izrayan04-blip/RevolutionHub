# Modèle commerce et contenu

## Product
Champs minimum :
- `id`
- `slug`
- `name`
- `brand`
- `category`
- `short_description`
- `full_description`
- `access_type`
- `duration`
- `fulfillment_mode`
- `delivery_eta`
- `price`
- `compare_at_price` facultatif
- `currency`
- `stock_status`
- `platforms`
- `regions`
- `requirements`
- `limitations`
- `warranty`
- `support_policy`
- `supplier_reference` privé
- `distribution_evidence_status` privé
- `terms_review_status` privé
- `last_verified_at`
- `status`
- médias et SEO

## Types d’accès
Employer uniquement une valeur exacte et compréhensible :
- clé/licence
- activation sur le compte du client
- invitation autorisée
- compte individuel transféré avec droit documenté
- autre mécanisme documenté

Ne jamais masquer un accès partagé ou collectif derrière le mot « abonnement personnel ».

## Livraison
Valeurs possibles :
- automatique
- manuelle
- email
- espace client
- activation assistée

Les secrets et identifiants ne doivent pas apparaître dans les analytics, URLs ou logs.

## Statuts
- draft
- compliance_review
- ready
- active
- paused
- unavailable
- archived

Un produit ne passe à `active` que si sa description, sa provenance, ses conditions, sa garantie et son support sont validés.

## Discovery
Champs :
- `id`
- `slug`
- `name`
- `type`: free_platform | alternative
- `official_url`
- `description`
- `replaces`
- `pricing_model`
- `account_required`
- `ads`
- `platforms`
- `advantages`
- `limitations`
- `submitted_by`
- `moderation_status`
- `verified_at`
- `review_due_at`
- `status`

## Avis
- Lier un avis à une commande quand il concerne un achat.
- Distinguer avis produit, avis support et vote communautaire.
- Ne jamais générer de faux avis ou faux compteurs.

## Prix et promotions
- Prix calculé côté serveur.
- Historique ou preuve du prix de référence avant remise.
- Dates réelles de début/fin.
- Pas de faux stock, fausse urgence ou faux compte à rebours.

## Contenu
La copie doit expliquer :
- ce qui est reçu ;
- quand et comment ;
- pendant combien de temps ;
- sur quels appareils ;
- ce qui peut interrompre le service ;
- ce que couvre le remplacement ;
- comment contacter le support.
