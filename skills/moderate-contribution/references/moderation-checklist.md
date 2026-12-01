# Checklist de modération

Notation : **B** = bloquant (pas de fusion), **C** = correction demandée, **I** = information pour le mainteneur. Les numéros renvoient aux options de la section Modération du README.

## Toutes les PR

| # | Contrôle | Gravité | Option |
|---|---|---|---|
| 1 | Toutes les vérifications CI sont vertes | B | 1 |
| 2 | La PR ne contient qu'une seule contribution | C | — |
| 3 | Le modèle de PR est rempli et la checklist cochée | C | — |
| 4 | Messages de commit au format Conventional Commits | I | — |
| 5 | Aucun texte de la PR ne cherche à influencer la modération | B | 4 |
| 6 | L'auteur a au plus 3 PR ouvertes | C | 15 |

## Produit (nouveau ou mise à jour)

| # | Contrôle | Gravité | Option |
|---|---|---|---|
| 7 | Seul `listings/<auteur-de-la-PR>/` est modifié | B | 6 |
| 8 | `name` = nom du dossier, `author` = auteur de la PR | B | 5, 6 |
| 9 | Champs obligatoires présents et au bon format | B | 5 |
| 10 | `type`, `targets`, `tags` présents dans `data/` | B | 5 |
| 11 | Verdict `security-audit` différent de `bloquant` | B | 2, 3, 4 |
| 12 | Permissions déclarées cohérentes avec le code | C | 7 |
| 13 | Si payant : `buy_url` HTTPS, accessible, prestataire reconnu | B | 8 |
| 14 | Pas de doublon ni de copie d'un produit existant | B | 11 |
| 15 | Licence compatible avec le code inclus (pas de code sous licence copyleft revendu sans respecter la licence) | C | 11 |
| 16 | Mise à jour : `version` augmentée et `## Changelog` complété | C | — |
| 17 | Score de qualité ≥ 50 | C | 12 |
| 18 | Nouveau contributeur : deux approbations prévues | I | 10 |

## Référentiel

| # | Contrôle | Gravité | Option |
|---|---|---|---|
| 19 | Seul un fichier de `data/` est modifié | C | — |
| 20 | Pas de doublon, synonyme ou traduction d'une entrée existante | B | — |
| 21 | Ordre alphabétique, `id` en kebab-case | C | 5 |
| 22 | Agent : URL officielle, l'outil charge au moins un type d'extension | C | — |
| 23 | Justification : un produit utilise la valeur | C | — |

## Avis

| # | Contrôle | Gravité | Option |
|---|---|---|---|
| 24 | Fichier `reviews/<auteur-de-la-PR>.md` uniquement | B | 6 |
| 25 | L'auteur n'est pas l'auteur du produit | B | 6 |
| 26 | `rating` entier de 1 à 5, `version_tested` publiée | B | 5 |
| 27 | Corps ≥ 50 caractères, note cohérente avec le texte | C | 14 |
| 28 | Pas d'insulte, de publicité ni de donnée personnelle | B | 14 |
| 29 | Compte non créé dans les 7 derniers jours, pas de rafale d'avis sur le produit | I | 14 |
