<!--
Merci de contribuer à AgentBazaar !
Une PR = une seule contribution. Cochez le type, puis la checklist correspondante.
Guide complet : README.md > Contribuer
-->

## Type de contribution

- [ ] A/B — Nouveau produit
- [ ] A/B — Mise à jour ou retrait d'un produit
- [ ] C — Ajout au référentiel (`data/`)
- [ ] D — Avis sur un produit

## Description

<!-- Quoi et pourquoi, en quelques lignes. Pour une mise à jour : ce qui change dans cette version. -->

## Checklist

### Produit (nouveau ou mise à jour)

- [ ] Le dossier est `listings/<mon-pseudo>/<nom-du-produit>/` et je ne modifie que celui-ci
- [ ] Les champs obligatoires de `listing.md` sont remplis (`name`, `title`, `type`, `targets`, `version`, `license`, `price`, `author`, `summary`)
- [ ] `type`, `targets` et `tags` utilisent des valeurs de `data/`
- [ ] Si le produit est payant : `currency` et `buy_url` sont renseignés et le lien fonctionne
- [ ] La section `## Permissions requises` décrit les accès fichiers, réseau et commandes
- [ ] Pour une mise à jour : `version` est augmentée et le `## Changelog` est complété
- [ ] Aucun secret (clé API, mot de passe, token) dans les fichiers

### Référentiel

- [ ] L'entrée est ajoutée par ordre alphabétique, avec un identifiant en kebab-case
- [ ] Elle ne fait pas doublon avec une entrée existante
- [ ] J'indique ci-dessus quel produit l'utilise

### Avis

- [ ] Le fichier est `reviews/<mon-pseudo>.md`
- [ ] Je ne suis pas l'auteur du produit
- [ ] `version_tested` correspond à une version publiée
- [ ] L'avis est factuel, sans donnée personnelle ni publicité

### Pour tous

- [ ] Le message de commit suit Conventional Commits (`feat(listing): …`, `docs(review): …`)
