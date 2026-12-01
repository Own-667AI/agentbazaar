# 🛒 AgentBazaar

> La marketplace communautaire des extensions pour agents IA de code : skills, hooks, commandes, agents, serveurs MCP et plugins.

AgentBazaar est un site **100 % statique** sur lequel les développeurs publient, partagent et vendent les briques qu'ils ont créées pour leurs agents IA (Claude Code, Cursor, Codex, GitHub Copilot…). Toutes les contributions passent par **Git** : une fiche produit est un dossier dans ce dépôt, proposée par *pull request*, vérifiée par l'intégration continue puis publiée automatiquement.

---

## 📌 Sommaire

- [Le concept](#-le-concept)
- [Public visé](#-public-visé)
- [Ce qu'on peut publier](#-ce-quon-peut-publier)
- [Un site statique qui vend : comment ?](#-un-site-statique-qui-vend--comment-)
- [Fonctionnalités du site](#-fonctionnalités-du-site)
- [Architecture technique](#-architecture-technique)
- [Structure d'une fiche produit](#-structure-dune-fiche-produit)
- [Maquette](#-maquette)
- [Feuille de route](#-feuille-de-route)
- [Crédits](#-crédits)

---

## 💡 Le concept

Les agents IA de code deviennent extensibles : on peut leur ajouter des **skills** (savoir-faire documentés), des **hooks** (scripts déclenchés automatiquement), des **commandes**, des **sous-agents** ou des **serveurs MCP**. Ces extensions sont aujourd'hui dispersées dans des gists, des dépôts personnels et des fils Discord, sans aucune garantie de qualité ni de sécurité.

AgentBazaar centralise ces extensions dans un catalogue unique :

- **découvrable** : recherche, filtres par type, par agent compatible, par prix et par thème ;
- **fiable** : chaque contribution est analysée automatiquement (sécurité, format, liens) avant publication ;
- **ouvert** : n'importe qui peut publier, gratuitement ou contre rémunération ;
- **transparent** : tout l'historique des fiches (versions, corrections, modérations) est visible dans Git.

## 👥 Public visé

| Profil | Ce qu'il vient chercher |
|---|---|
| **Développeurs utilisateurs d'agents IA** | Des extensions prêtes à l'emploi pour gagner du temps (revue de code, tests, commits, déploiement…) |
| **Créateurs d'extensions** | Une vitrine pour faire connaître leur travail et le monétiser |
| **Équipes / entreprises** | Des briques auditées à intégrer dans leur outillage interne |

## 🧩 Ce qu'on peut publier

| Type | Description | Exemple |
|---|---|---|
| `skill` | Dossier `SKILL.md` + ressources qui apprend une procédure à l'agent | « Rédiger une migration SQL réversible » |
| `hook` | Script exécuté avant/après une action de l'agent | Bloquer un commit contenant un secret |
| `command` | Commande personnalisée (slash command) | `/changelog` qui génère le changelog d'une release |
| `agent` | Sous-agent spécialisé avec son prompt et ses outils | Agent « auditeur d'accessibilité » |
| `mcp` | Serveur MCP donnant accès à un outil ou une API | Connecteur vers un outil de ticketing |
| `plugin` | Pack regroupant plusieurs éléments ci-dessus | « Kit qualité Python » (skill + hooks + commandes) |

## 💳 Un site statique qui vend : comment ?

Un site statique **n'encaisse aucun paiement lui-même** : il n'a ni serveur, ni base de données, ni compte utilisateur. AgentBazaar joue donc le rôle de **vitrine et de catalogue** :

- **Produits gratuits** : le code est directement dans le dépôt, téléchargeable depuis la fiche.
- **Produits payants** : la fiche contient un prix et un **lien d'achat externe** appartenant au vendeur (Stripe Payment Link, Gumroad, Lemon Squeezy…). Le paiement et la livraison se font chez ce prestataire.
- **Freemium** : une version de démonstration est publiée dans le dépôt, la version complète est livrée après achat.

Ce choix garde le site simple, gratuit à héberger et sans données personnelles à protéger.

## ✨ Fonctionnalités du site

- **Page d'accueil** : produits mis en avant, nouveautés, catégories populaires.
- **Catalogue** : recherche plein texte côté client, filtres (type, agent compatible, gratuit/payant, tags), tri.
- **Fiche produit** : description, captures, compatibilité, version, licence, prix, bouton « Télécharger » ou « Acheter », historique des versions.
- **Page vendeur** : profil (issu de GitHub), liste de ses produits, badge « vendeur vérifié ».
- **Page « Contribuer »** : comment publier ou mettre à jour un produit (détaillée dans les étapes suivantes).
- **Badges de confiance** : « Analysé par la CI », « Revu par un mainteneur », « Sans accès réseau »…

## 🏗️ Architecture technique

```
Contributeur ──PR──▶ GitHub ──▶ CI (GitHub Actions) ──▶ Build du site statique ──▶ GitHub Pages
                                 │
                                 ├─ validation du format (YAML, structure)
                                 ├─ analyses de sécurité
                                 └─ vérification des liens
```

| Brique | Choix envisagé |
|---|---|
| Générateur de site statique | Astro (ou Hugo) |
| Contenu | Fichiers Markdown + en-tête YAML dans `listings/` |
| Recherche | Index JSON généré au build + recherche côté client (Pagefind / Fuse.js) |
| Hébergement | GitHub Pages |
| Intégration continue | GitHub Actions |
| Paiement | Liens externes fournis par les vendeurs |

## 📁 Structure d'une fiche produit

```
listings/
└── <pseudo-github>/
    └── <nom-du-produit>/
        ├── listing.md     # métadonnées + description
        ├── preview.png    # capture affichée sur la fiche
        └── src/           # code de l'extension (ou version démo)
```

Exemple de `listing.md` :

```markdown
---
name: git-commit-guardian
title: Git Commit Guardian
type: hook                 # skill | hook | command | agent | mcp | plugin
targets: [claude-code, cursor]
version: 1.2.0
license: MIT
price: 4.99                # 0 = gratuit
currency: EUR
buy_url: https://buy.stripe.com/exemple
tags: [git, security]
author: pseudo-github
---

Bloque automatiquement tout commit contenant une clé API, un mot de passe
ou un fichier `.env`, et explique à l'agent comment corriger.
```

## 🎨 Maquette

Maquette générée avec [Stitch](https://stitch.withgoogle.com/). Le dossier [`mockups/`](mockups/) contient, pour chaque page, l'export HTML interactif de Stitch (à ouvrir dans un navigateur) et une capture PNG, ainsi que le [design system](mockups/agentbazaar_design_system.md) (couleurs, typographie, espacements, composants).

**Identité visuelle** : thème sombre « Noir minuit » (`#0B0B0C`), texte « Blanc pur » (`#FFFFFF`) et accents « Vert citron » (`#C6F432`) pour les actions, les prix et les badges de sécurité. Polices : Alata (titres), Instrument Sans (texte), Spline Sans Mono (code, versions, prix).

### Accueil — [HTML](mockups/agentbazaar_home.html)

Recherche, catégories d'extensions et produits mis en avant avec leurs badges « CI scanned » / « Reviewed ».

![Accueil](mockups/home.png)

### Catalogue — [HTML](mockups/agentbazaar_catalog.html)

Recherche et filtres par type, agent compatible, prix et tags (fonctionnels dans l'export HTML).

![Catalogue](mockups/catalog.png)

### Fiche produit — [HTML](mockups/agentbazaar_product_detail.html)

Description, compatibilité, configuration, onglets Permissions & Sécurité / Changelog, encart d'achat avec lien externe et version d'essai.

![Fiche produit](mockups/product.png)

## 🗺️ Feuille de route

- [x] Étape 1 — Objectif du site
- [x] Étape 2 — Dépôt, concept et maquette
- [ ] Étape 3 — Processus de contribution (Git, PR, commandes GitOps)
- [ ] Étape 4 — Modération des contributions
- [ ] Étape 5 — Skills de contribution et de modération (`skills/`)

## 🙌 Crédits

Projet réalisé dans le cadre de l'atelier « Contributions communautaires en CI/CD ».

| Membre | GitHub |
|---|---|
| Enzo B. | [@peakthedev-art](https://github.com/peakthedev-art) |
| Mateo D. | [@mdeguil](https://github.com/mdeguil) |
| Tom C. | [@chaudettom](https://github.com/chaudettom) |
| Owen A. | [@Own-667AI](https://github.com/Own-667AI) |
