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
- [Contribuer](#-contribuer)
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
summary: Bloque les commits contenant un secret avant que l'agent ne les pousse.
---

Bloque automatiquement tout commit contenant une clé API, un mot de passe
ou un fichier `.env`, et explique à l'agent comment corriger.
```

Un exemple complet, à copier, se trouve dans [`listings/_exemple/`](listings/_exemple/).

## 🤝 Contribuer

Toutes les contributions passent par **Git et des pull requests (PR)**, sur le modèle de [Brown Bag Lunch](https://github.com/brownbaglunch/bblfr_data) : le site est régénéré automatiquement à partir du contenu du dépôt dès qu'une PR est fusionnée. Il n'y a ni compte à créer ni formulaire sur le site.

Quatre parcours sont proposés :

| Parcours | Pour qui | Ce qu'on modifie |
|---|---|---|
| [A. Publier ou mettre à jour un produit (Git)](#a-publier-ou-mettre-à-jour-un-produit-avec-git) | Développeurs à l'aise avec Git | `listings/<pseudo>/<produit>/` |
| [B. Publier depuis le navigateur](#b-publier-depuis-le-navigateur-sans-rien-installer) | Débutants, sans Git installé | `listings/<pseudo>/<produit>/` |
| [C. Enrichir les référentiels](#c-enrichir-les-référentiels) | Toute la communauté | `data/agents.yml`, `data/tags.yml` |
| [D. Laisser un avis](#d-laisser-un-avis-sur-un-produit) | Utilisateurs d'un produit | `listings/<pseudo>/<produit>/reviews/` |

### Règles communes

- **Une PR = une seule contribution** : un produit, une mise à jour, un avis ou un ajout au référentiel. Une PR qui mélange plusieurs sujets est refusée.
- **Un dossier par produit**, jamais de fichier partagé entre vendeurs. Brown Bag Lunch stocke tous ses orateurs dans un seul `baggers.js`, ce qui provoque des conflits de fusion ([issue #160](https://github.com/brownbaglunch/bblfr_data/issues/160)) ; ici, deux vendeurs ne modifient jamais le même fichier.
- **Nom de branche** : `listing/<produit>`, `update/<produit>`, `data/<sujet>` ou `review/<produit>`.
- **Messages de commit** au format [Conventional Commits](https://www.conventionalcommits.org/fr/) :
  `feat(listing): ajout de git-commit-guardian`, `fix(listing): correction du lien d'achat`, `feat(data): ajout de l'agent windsurf`, `docs(review): avis sur pg-schema-guard`.
- **La PR suit le [modèle de PR](.github/pull_request_template.md)** : checklist à cocher avant de demander une relecture.
- Les valeurs `type`, `targets` et `tags` d'une fiche doivent exister dans les [référentiels](#c-enrichir-les-référentiels).

### Cycle de vie d'une contribution

```mermaid
flowchart LR
    A[Fork / branche] --> B[Ajout ou modification des fichiers]
    B --> C[Pull request]
    C --> D{Vérifications CI}
    D -- échec --> B
    D -- succès --> E{Relecture mainteneur}
    E -- changements demandés --> B
    E -- approuvée --> F[Fusion dans main]
    F --> G[Build et déploiement du site]
```

### A. Publier ou mettre à jour un produit avec Git

**Publier un nouveau produit**

1. **Forker** le dépôt sur GitHub, puis cloner son fork :
   ```bash
   git clone https://github.com/<votre-pseudo>/agentbazaar.git
   cd agentbazaar
   git switch -c listing/<nom-du-produit>
   ```
2. **Copier l'exemple** et le renommer :
   ```bash
   cp -r listings/_exemple/git-commit-guardian listings/<votre-pseudo>/<nom-du-produit>
   ```
3. **Remplir `listing.md`** : champs obligatoires de l'en-tête YAML, description, puis ajouter `preview.png` et le code dans `src/` (version complète si gratuit, version de démonstration si payant).
4. **Committer et pousser** :
   ```bash
   git add listings/<votre-pseudo>/<nom-du-produit>
   git commit -m "feat(listing): ajout de <nom-du-produit>"
   git push -u origin listing/<nom-du-produit>
   ```
5. **Ouvrir la pull request** vers `main` du dépôt AgentBazaar et cocher la checklist du modèle.
6. **Répondre aux retours** : la CI et les mainteneurs commentent la PR ; on corrige en poussant de nouveaux commits sur la même branche, la PR se met à jour toute seule.
7. Une fois la PR **fusionnée**, le produit apparaît sur le site au déploiement suivant.

**Mettre à jour son produit**

- Même procédure sur une branche `update/<nom-du-produit>`, en ne modifiant **que son propre dossier**.
- Augmenter `version` selon le [versionnage sémantique](https://semver.org/lang/fr/) (`1.2.0` → `1.2.1` pour une correction, `1.3.0` pour une nouveauté, `2.0.0` pour un changement incompatible) et décrire le changement dans la section `## Changelog` de la fiche.
- Commit : `feat(listing): <produit> v1.3.0` ou `fix(listing): <produit> v1.2.1`.

**Retirer son produit** : PR qui supprime son dossier, commit `chore(listing): retrait de <produit>`.

### B. Publier depuis le navigateur, sans rien installer

C'est la méthode qu'utilisent la majorité des contributeurs de Brown Bag Lunch (leurs PR s'intitulent souvent « Update baggers.js »). GitHub crée lui-même le fork, la branche et la PR.

1. Sur GitHub, ouvrir le dossier [`listings/_exemple/git-commit-guardian/`](listings/_exemple/git-commit-guardian/), cliquer sur `listing.md` puis sur l'icône **Copy raw file**.
2. Revenir dans [`listings/`](listings/) et cliquer sur **Add file → Create new file**.
3. Dans le nom du fichier, taper `<votre-pseudo>/<nom-du-produit>/listing.md` : chaque `/` crée un dossier.
4. Coller l'exemple et l'adapter.
5. Cliquer sur **Commit changes…**, écrire le message `feat(listing): ajout de <nom-du-produit>` et choisir **Create a new branch and start a pull request**. GitHub propose automatiquement de forker le dépôt si vous n'avez pas les droits d'écriture.
6. Pour ajouter `preview.png` et les fichiers de `src/`, ouvrir la branche de la PR puis **Add file → Upload files** dans le dossier du produit.
7. Ouvrir la PR et suivre la checklist, comme au parcours A.

Pour une **mise à jour**, ouvrir sa fiche sur GitHub et cliquer sur l'icône ✏️ **Edit this file** : la suite est identique.

### C. Enrichir les référentiels

Les filtres du catalogue reposent sur des listes de valeurs communes, stockées dans [`data/`](data/). Comme la liste des villes de Brown Bag Lunch, elles évitent qu'un même agent soit écrit de trois façons (`claude-code`, `Claude Code`, `claudecode`) et que les filtres se fragmentent.

| Fichier | Contenu | Exemple d'ajout |
|---|---|---|
| [`data/agents.yml`](data/agents.yml) | Agents IA compatibles (valeurs de `targets`) | Un nouvel agent de code qui accepte les skills |
| [`data/tags.yml`](data/tags.yml) | Thèmes du catalogue (valeurs de `tags`) | `accessibility`, `terraform` |

1. Créer une branche `data/<sujet>` (ou passer par l'éditeur web comme au parcours B).
2. Ajouter l'entrée **par ordre alphabétique** en respectant le format du fichier : identifiant en *kebab-case*, libellé affiché, courte description, et lien officiel pour un agent.
3. Commit : `feat(data): ajout de l'agent <nom>` ou `feat(data): ajout du tag <nom>`.
4. Dans la PR, **justifier l'ajout** : au moins un produit existant ou à venir qui l'utilise, et pas de doublon avec une entrée existante.

Un ajout au référentiel fait l'objet d'une **PR séparée** de celle du produit qui l'utilise, et doit être fusionné en premier.

### D. Laisser un avis sur un produit

Les avis sont des fichiers Markdown versionnés : ils sont publics, signés par le compte GitHub de leur auteur et leur historique est consultable.

1. Créer le fichier `listings/<vendeur>/<produit>/reviews/<votre-pseudo>.md` (avec Git ou l'éditeur web), à partir de l'[exemple d'avis](listings/_exemple/git-commit-guardian/reviews/exemple-relecteur.md) :
   ```markdown
   ---
   author: votre-pseudo
   rating: 4                 # note de 1 à 5
   version_tested: 1.2.0
   agent: claude-code        # valeur de data/agents.yml
   date: 2026-12-01
   ---

   Ce qui fonctionne, ce qui manque, dans quel contexte vous l'avez utilisé.
   ```
2. Commit : `docs(review): avis sur <produit>` et ouvrir la PR.

Règles :
- **un avis par personne et par produit** (le nom du fichier est votre pseudo) ; pour le modifier, éditer son propre fichier ;
- **pas d'avis sur son propre produit** : `author` doit être différent de l'`author` de la fiche ;
- l'avis doit porter sur une **version publiée** et rester factuel : pas d'insulte, pas de publicité, pas de données personnelles ;
- le vendeur peut répondre dans la conversation de la PR, mais ne peut pas modifier l'avis.

La note moyenne et le nombre d'avis affichés sur la fiche sont calculés au build à partir de ces fichiers.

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
- [x] Étape 3 — Processus de contribution (Git, PR, référentiels, avis)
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
