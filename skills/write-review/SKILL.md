---
name: write-review
description: Rédiger et proposer un avis sur un produit du catalogue AgentBazaar, sous forme de fichier Markdown versionné ajouté par pull request. À utiliser quand un utilisateur veut noter une extension qu'il a utilisée ou modifier son propre avis.
---

# Laisser un avis sur un produit AgentBazaar

Un avis est un fichier `listings/<vendeur>/<produit>/reviews/<pseudo>.md`, ajouté par pull request. Tu aides l'utilisateur à le rédiger ; **c'est son avis, avec ses mots** : tu structures et tu corriges, tu n'inventes ni expérience ni note.

## 1. Vérifier l'éligibilité

Arrête-toi et explique pourquoi si l'une de ces conditions n'est pas remplie :
- le produit existe dans `listings/` ;
- l'utilisateur n'est **pas** l'`author` du produit ;
- il a réellement utilisé le produit, dans une **version publiée** (présente dans le `## Changelog` de la fiche) ;
- il n'a pas déjà un avis sur ce produit : sinon, on **modifie** son fichier existant au lieu d'en créer un second.

## 2. Recueillir l'expérience

Demande :
1. la version utilisée et l'agent (`id` de `data/agents.yml`) ;
2. le contexte : type de projet, durée d'utilisation ;
3. ce qui a fonctionné, ce qui a posé problème ;
4. la note de 1 à 5.

## 3. Rédiger

Pars de [assets/review-template.md](assets/review-template.md). Règles :
- **50 caractères minimum** dans le corps, factuel et vérifiable ;
- la note doit être cohérente avec le texte (un texte très négatif avec 5/5 est signalé à l'utilisateur) ;
- pas d'insulte, pas d'attaque personnelle envers le vendeur ;
- pas de lien publicitaire ni de promotion d'un produit concurrent ;
- pas de donnée personnelle ou confidentielle (nom de client, URL interne, extrait de code privé, secret) ;
- un problème de **sécurité** ne se signale pas dans un avis public : redirige vers le skill `handle-report` (signalement privé).

## 4. Proposer

Après accord de l'utilisateur :

```bash
git switch -c review/<produit>
git add listings/<vendeur>/<produit>/reviews/<pseudo>.md
git commit -m "docs(review): avis sur <produit>"
git push -u origin review/<produit>
gh pr create --fill
```

Dans la PR, coche le type « D — Avis sur un produit » et la checklist « Avis ». Le vendeur peut répondre dans la conversation de la PR mais ne peut pas modifier l'avis.
