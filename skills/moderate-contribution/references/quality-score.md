# Grille du score de qualité d'une fiche (sur 100)

| Critère | Points | Condition |
|---|---|---|
| Résumé | 5 | `summary` présent, une phrase, 160 caractères max |
| Description | 15 | Section `## Description` d'au moins 300 caractères, qui dit ce que fait le produit et pour qui |
| Installation | 15 | Section `## Installation` avec des étapes numérotées |
| Permissions | 15 | Section `## Permissions requises` explicite (y compris « aucun accès réseau ») |
| Changelog | 10 | Section `## Changelog` avec au moins la version actuelle |
| Aperçu | 10 | `preview.png` présent |
| Dépôt source | 10 | `repository` renseigné et accessible |
| Licence | 5 | Identifiant SPDX valide ou `Proprietary` |
| Tags | 5 | Au moins un tag de `data/tags.yml` |
| Avis | 10 | Au moins un avis publié (0 pour un nouveau produit) |
| **Total** | **100** | |

## Seuils

| Score | Décision |
|---|---|
| ≥ 70 | Fiche complète |
| 50 à 69 | Acceptable ; suggérer les améliorations dans le message |
| < 50 | Corrections demandées avant fusion |

Un nouveau produit peut atteindre 90 sans avis. Présente toujours le détail ligne par ligne, pour que le vendeur sache quoi améliorer.
