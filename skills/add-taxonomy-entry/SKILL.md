---
name: add-taxonomy-entry
description: Proposer l'ajout d'un agent compatible ou d'un tag dans les référentiels d'AgentBazaar (data/agents.yml, data/tags.yml). À utiliser quand une fiche produit a besoin d'une valeur de targets ou de tags qui n'existe pas encore.
---

# Ajouter une entrée aux référentiels AgentBazaar

Les champs `targets` et `tags` des fiches n'acceptent que des valeurs déclarées dans `data/`. Ce skill prépare la PR qui ajoute une nouvelle valeur. **Le contributeur valide avant tout commit, push ou ouverture de PR.**

## 1. Vérifier que l'ajout est nécessaire

1. Lis `data/agents.yml` ou `data/tags.yml`.
2. Cherche une entrée équivalente : même outil sous un autre nom, synonyme, singulier/pluriel, traduction (`securite` / `security`), sous-thème déjà couvert (`secrets` est couvert par `security`).
3. S'il existe un équivalent, propose de l'utiliser et arrête-toi là.

## 2. Rédiger l'entrée

| Champ | Agents (`agents.yml`) | Tags (`tags.yml`) |
|---|---|---|
| `id` | kebab-case, nom officiel de l'outil | kebab-case, en anglais, au singulier |
| `label` | nom officiel avec sa casse | libellé en français |
| `description` | une phrase factuelle, sans superlatif | une phrase qui délimite le thème |
| `url` | site ou dépôt **officiel** de l'agent | — |

Règles :
- insère l'entrée **à sa place alphabétique** (par `id`), avec une ligne vide avant et après ;
- n'invente pas d'URL : demande-la ou vérifie-la sur le site officiel ;
- un agent n'est accepté que s'il sait charger au moins un type d'extension du catalogue (skill, hook, commande, agent, MCP ou plugin).

## 3. Justifier et proposer

1. Branche : `data/<agent|tag>-<id>`.
2. Commit : `feat(data): ajout de l'agent <id>` ou `feat(data): ajout du tag <id>`.
3. Dans la PR (modèle `.github/pull_request_template.md`, type « C — Ajout au référentiel ») : quel produit existant ou à venir utilise la valeur, et pourquoi aucune entrée existante ne convient.
4. Cette PR ne contient **que** la modification du référentiel. La fiche produit qui en dépend sera proposée ensuite, une fois cette PR fusionnée.

```bash
git switch -c data/tag-terraform
git add data/tags.yml
git commit -m "feat(data): ajout du tag terraform"
git push -u origin data/tag-terraform
gh pr create --fill
```
