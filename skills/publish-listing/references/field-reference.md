# Référence des champs de `listing.md`

## En-tête YAML

| Champ | Obligatoire | Format | Règle |
|---|---|---|---|
| `name` | oui | kebab-case | Identique au nom du dossier du produit, unique dans le catalogue |
| `title` | oui | texte, 60 car. max | Nom affiché sur le site |
| `type` | oui | `skill` \| `hook` \| `command` \| `agent` \| `mcp` \| `plugin` | Un seul type ; un pack de plusieurs éléments est un `plugin` |
| `targets` | oui | liste d'`id` | Valeurs de `data/agents.yml` uniquement |
| `version` | oui | semver `X.Y.Z` | Augmentée à chaque mise à jour du code |
| `license` | oui | identifiant SPDX ou `Proprietary` | `MIT`, `Apache-2.0`, `GPL-3.0`, `Proprietary`… |
| `price` | oui | nombre ≥ 0 | `0` = gratuit |
| `author` | oui | pseudo GitHub | Identique au dossier parent et à l'auteur de la PR |
| `summary` | oui | texte, 160 car. max | Une phrase, affichée sur les cartes du catalogue |
| `currency` | si `price > 0` | code ISO 4217 | `EUR`, `USD`… |
| `buy_url` | si `price > 0` | URL HTTPS | Chez un prestataire de paiement reconnu |
| `tags` | non | liste d'`id` | Valeurs de `data/tags.yml` uniquement |
| `repository` | non | URL | Dépôt source public du produit |
| `preview` | non | chemin relatif | `preview.png`, 1280×720 conseillé |
| `status` | non | `quarantine` | Réservé aux mainteneurs : retire le produit du site |

## Sections Markdown attendues

| Section | Contenu |
|---|---|
| `## Description` | Ce que fait le produit, pour qui, dans quel contexte |
| `## Installation` | Étapes numérotées, par agent compatible si elles diffèrent |
| `## Permissions requises` | Fichiers lus/écrits, accès réseau, commandes, variables d'environnement. « Aucun accès réseau » doit être explicite |
| `## Changelog` | Une ligne par version, la plus récente en premier |

Chaque section présente améliore le score de qualité de la fiche (voir `skills/moderate-contribution/references/quality-score.md`).
