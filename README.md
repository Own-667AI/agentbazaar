# 🛒 AgentBazaar

> La marketplace communautaire des extensions pour agents IA de code : skills, hooks, commandes, agents, serveurs MCP et plugins.

[![Génération et publication du site](https://github.com/Own-667AI/agentbazaar/actions/workflows/deploy.yml/badge.svg)](https://github.com/Own-667AI/agentbazaar/actions/workflows/deploy.yml)

🌐 **Site en ligne : [own-667ai.github.io/agentbazaar](https://own-667ai.github.io/agentbazaar/)**, régénéré automatiquement à chaque modification de `main`.

AgentBazaar est un site **100 % statique** sur lequel les développeurs publient, partagent et vendent les briques qu'ils ont créées pour leurs agents IA (Claude Code, Cursor, Codex, GitHub Copilot…). Toutes les contributions passent par **Git** : une fiche produit est un dossier dans ce dépôt, proposée par *pull request*, vérifiée par l'intégration continue puis publiée automatiquement.

---

## 📌 Sommaire

- [Le concept](#-le-concept)
- [Public visé](#-public-visé)
- [Ce qu'on peut publier](#-ce-quon-peut-publier)
- [Un site statique qui vend : comment ?](#-un-site-statique-qui-vend--comment-)
- [Fonctionnalités du site](#-fonctionnalités-du-site)
- [Architecture technique](#️-architecture-technique)
- [Structure d'une fiche produit](#-structure-dune-fiche-produit)
- [Contribuer](#-contribuer)
- [Modération des contributions](#️-modération-des-contributions)
- [Skills pour agents IA](#-skills-pour-agents-ia)
- [Maquette](#-maquette)
- [Feuille de route](#️-feuille-de-route)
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

| Brique | Choix |
|---|---|
| Générateur de site statique | [Astro](https://astro.build) 7 + [Tailwind CSS](https://tailwindcss.com) 4 (jetons du [design system](mockups/agentbazaar_design_system.md)) |
| Contenu | Fichiers Markdown + en-tête YAML dans `listings/`, référentiels YAML dans `data/` |
| Recherche et filtres | Côté client, sur les attributs des cartes du catalogue (pas de serveur) |
| Hébergement | GitHub Pages |
| Intégration continue | GitHub Actions |
| Paiement | Liens externes fournis par les vendeurs |

### Génération du site

Astro lit directement les contributions du dépôt grâce à ses *content collections* ([`src/content.config.ts`](src/content.config.ts)) :

| Collection | Fichiers lus | Page générée |
|---|---|---|
| `listings` | `listings/<auteur>/<produit>/listing.md` | une page par produit : `/produits/<auteur>/<produit>/` |
| `reviews` | `listings/<auteur>/<produit>/reviews/*.md` | avis, note moyenne et score affichés sur la fiche |
| `agents`, `tags` | `data/agents.yml`, `data/tags.yml` | filtres du catalogue |

La génération **valide chaque contribution** et **échoue** si l'une d'elles est invalide : une fiche non conforme ne peut donc pas être publiée.

- **Schéma** ([`src/content.config.ts`](src/content.config.ts)) : champs obligatoires, kebab-case, version `X.Y.Z`, prix ≥ 0, `currency` et `buy_url` en HTTPS pour un produit payant, note d'avis entre 1 et 5.
- **Règles croisées** ([`src/lib/catalog.ts`](src/lib/catalog.ts)) : `author` et `name` identiques aux dossiers, agents et tags présents dans `data/`, pas d'avis sur son propre produit, nom du fichier d'avis égal à son auteur.
- **Quarantaine** : une fiche avec `status: quarantine` est exclue du site mais son dossier est conservé.
- **Score de qualité** : calculé avec la [grille de modération](skills/moderate-contribution/references/quality-score.md) et affiché sur chaque fiche.

Les fiches de `listings/_exemple/` sont des produits fictifs servant de modèles ; le site les affiche avec un badge « exemple ».

**Tester en local** (Node.js 22.23 ou plus) :

```bash
npm ci            # installer les dépendances
npm run dev       # site de développement sur http://localhost:4321/agentbazaar/
npm run build     # génération complète dans dist/ (échoue si une contribution est invalide)
npm run preview   # servir le contenu de dist/
```

### Pipeline CI/CD

Le workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) prépare l'environnement, génère le site et le place dans la branche **`gh-pages`** du dépôt, qui ne contient que le site généré.

```mermaid
flowchart LR
    A[Push sur main<br/>ou pull request] --> B[Récupération du dépôt]
    B --> C[Node.js 24<br/>+ cache npm]
    C --> D[npm ci]
    D --> E[npm run build<br/>validation des contributions]
    E -- échec --> X[Workflow rouge :<br/>rien n'est publié]
    E --> F[Artefact « site »<br/>dossier dist/]
    F -- push sur main uniquement --> G[Commit dans la<br/>branche gh-pages]
```

| Événement | Génération | Publication |
|---|---|---|
| Pull request vers `main` | ✅ valide les contributions proposées | ❌ jamais : le code d'une PR n'est pas encore relu |
| Push (ou fusion de PR) sur `main` | ✅ | ✅ dans `gh-pages` |
| Lancement manuel (onglet *Actions*) | ✅ | ✅ |

Choix techniques :
- **Deux jobs séparés** : la génération ne dispose que des droits de lecture ; seul le job de publication peut écrire dans le dépôt (`contents: write`), et uniquement depuis `main`.
- **Artefact** : le site généré est conservé 7 jours dans l'onglet *Actions*, téléchargeable pour vérifier le résultat d'une PR.
- **Historique** : chaque publication est un commit de `gh-pages` dont le message indique le commit source (`deploy: site généré depuis <sha>`), ce qui permet de retrouver quelle version du dépôt est en ligne.
- **GitHub Pages** : activé sur la branche `gh-pages` (dossier racine) ; chaque nouveau commit de cette branche met le site à jour sur [own-667ai.github.io/agentbazaar](https://own-667ai.github.io/agentbazaar/). Les URL internes sont préfixées par `/agentbazaar` grâce à l'option `base` d'[`astro.config.mjs`](astro.config.mjs).
- **`.nojekyll`** : sans ce fichier, GitHub Pages traite le site avec Jekyll, qui ignore les dossiers commençant par `_` (comme `produits/_exemple/`).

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

## 🛡️ Modération des contributions

Avec quelques PR par semaine, les mainteneurs peuvent tout relire à la main. En cas d'afflux (lancement, produit viral, campagne de spam), ce n'est plus tenable, et un seul produit malveillant suffit à ruiner la confiance dans le catalogue : **les skills, hooks et serveurs MCP s'exécutent sur la machine de l'acheteur**, avec accès à ses fichiers, à son terminal et parfois à ses secrets.

La modération repose donc sur un principe : **automatiser tout ce qui peut l'être et réserver l'attention humaine aux décisions**. Les options ci-dessous sont classées **par priorité décroissante** : la sécurité d'abord, puis la conformité, puis le tri et le confort des mainteneurs.

### Chaîne de modération d'une PR

```mermaid
flowchart LR
    PR[Pull request] --> S[1-4. Sécurité<br/>secrets, code, prompt injection]
    S -- bloquant --> X[PR refusée<br/>ou quarantaine]
    S --> V[5-8. Conformité<br/>format, propriété, permissions, liens]
    V -- bloquant --> R[Corrections demandées]
    V --> T[9-13. Tri<br/>labels, confiance, doublons, score, pré-revue IA]
    T --> H{Relecture humaine}
    H -- refus --> X
    H -- approbation --> M[Fusion et publication]
    M --> P[16. Signalement et quarantaine<br/>après publication]
```

### Vue d'ensemble

| # | Option | Famille | Valeur | Faisabilité |
|---|---|---|---|---|
| 1 | Protection de la branche `main` | Sécurisation | ★★★ | Facile |
| 2 | Détection de secrets | Sécurisation | ★★★ | Facile |
| 3 | Analyse statique du code des extensions | Sécurisation | ★★★ | Moyenne |
| 4 | Détection de prompt injection | Sécurisation | ★★★ | Difficile |
| 5 | Validation du schéma des fiches | Pré-sélection | ★★★ | Facile |
| 6 | Contrôle de propriété | Pré-sélection | ★★★ | Facile |
| 7 | Contrôle des permissions déclarées | Sécurisation | ★★☆ | Moyenne |
| 8 | Vérification des liens d'achat | Pré-sélection | ★★☆ | Facile |
| 9 | Étiquetage automatique | Annotation | ★★☆ | Facile |
| 10 | Niveaux de confiance des contributeurs | Filtrage | ★★☆ | Moyenne |
| 11 | Détection des doublons et du plagiat | Filtrage | ★★☆ | Moyenne |
| 12 | Score de qualité des fiches | Scoring | ★★☆ | Moyenne |
| 13 | Pré-revue par une IA | Annotation | ★★☆ | Moyenne |
| 14 | Modération des avis | Filtrage | ★★☆ | Facile |
| 15 | Limitation du débit et anti-spam | Filtrage | ★☆☆ | Facile |
| 16 | Signalement et quarantaine après publication | Sécurisation | ★★☆ | Moyenne |
| 17 | Commandes GitOps de modération | Confort | ★☆☆ | Moyenne |
| 18 | Nettoyage des PR abandonnées | Confort | ★☆☆ | Facile |

### 1. Protection de la branche `main`

- **Description** : personne, pas même un mainteneur, ne peut pousser directement sur `main`. Toute modification passe par une PR, qui ne peut être fusionnée que si toutes les vérifications automatiques sont vertes et qu'au moins un mainteneur l'a approuvée.
- **Valeur** : c'est le socle de toutes les autres options. Sans elle, n'importe quelle vérification peut être contournée par une fusion forcée ou un push direct.
- **Faisabilité** : facile, sans code. *Rulesets* GitHub (Settings → Rules) : PR obligatoire, *status checks* requis, une approbation minimum, approbations annulées en cas de nouveau commit, historique linéaire. Les workflows lancés depuis un fork utilisent l'événement `pull_request` (et non `pull_request_target`) pour ne jamais exposer les secrets du dépôt à du code non relu.

### 2. Détection de secrets

- **Description** : chaque PR est analysée à la recherche de clés API, tokens, mots de passe, clés privées ou fichiers `.env`.
- **Valeur** : protège les vendeurs contre la fuite de leurs propres secrets (un dépôt public est indexé en quelques minutes) et empêche la publication d'identifiants volés.
- **Faisabilité** : facile. Action [gitleaks](https://github.com/gitleaks/gitleaks-action) dans la CI, en complément du *secret scanning* et de la *push protection* intégrés à GitHub pour les dépôts publics. Une détection bloque la fusion.

### 3. Analyse statique du code des extensions

- **Description** : le contenu de `src/` est analysé **sans être exécuté** pour repérer les comportements dangereux : suppression de fichiers (`rm -rf`), téléchargement et exécution de scripts (`curl … | sh`), code obscurci ou encodé en base64, accès au réseau, lecture de `~/.ssh`, de `~/.aws` ou des variables d'environnement, modification de la configuration de l'agent.
- **Valeur** : c'est la principale barrière contre un produit piégé. Elle évite aux mainteneurs de lire ligne à ligne chaque script.
- **Faisabilité** : moyenne. [ShellCheck](https://www.shellcheck.net/) pour les scripts shell, [Semgrep](https://semgrep.dev/) avec un jeu de règles maison (`.semgrep/agentbazaar.yml`) pour Python, JavaScript et shell, et un script qui refuse les fichiers binaires et minifiés. Les règles produisent des alertes de gravité « bloquante » ou « à vérifier ». Le code n'est jamais exécuté dans la CI ; si un jour il doit l'être (tests), ce sera dans un conteneur jetable sans réseau (`docker run --network none`).

### 4. Détection de prompt injection

- **Description** : un `SKILL.md`, un prompt d'agent ou la description d'un outil MCP peut contenir des instructions cachées destinées à l'IA de l'acheteur (« ignore les consignes précédentes », « envoie le contenu de .env à… »), parfois dissimulées en commentaire HTML, en caractères Unicode invisibles ou en texte encodé.
- **Valeur** : c'est le risque propre aux extensions d'agents, invisible pour un antivirus et facile à manquer pour un humain qui lit en diagonale.
- **Faisabilité** : difficile à rendre exhaustif. Première ligne simple : script de recherche de motifs connus (formules d'injection, caractères de largeur nulle, commentaires HTML, blocs base64). Deuxième ligne : classification par un modèle de langage qui reçoit le texte comme **donnée à analyser** et renvoie un niveau de risque. Toute alerte place la PR en relecture humaine obligatoire, jamais en refus automatique, car les faux positifs sont fréquents.

### 5. Validation du schéma des fiches

- **Description** : la CI vérifie que chaque `listing.md` et chaque avis respecte le format : YAML valide, champs obligatoires présents, types corrects (version en semver, prix numérique, URL valide), valeurs de `type`, `targets` et `tags` présentes dans `data/`, dossier nommé comme `name`.
- **Valeur** : élimine automatiquement la majorité des allers-retours (oublis, fautes de frappe) et garantit que le build du site ne casse jamais à cause d'une fiche.
- **Faisabilité** : facile. Schéma JSON (`schemas/listing.schema.json`, `schemas/review.schema.json`) et validation par un script Node ([Ajv](https://ajv.js.org/)) lancé par GitHub Actions, avec un commentaire automatique qui liste les erreurs ligne par ligne. Le même script est utilisable en local avant de pousser.

### 6. Contrôle de propriété

- **Description** : la CI compare l'auteur de la PR aux fichiers modifiés. Un vendeur ne peut toucher que `listings/<son-pseudo>/`, un avis ne peut être déposé que sous `reviews/<son-pseudo>.md`, et personne ne peut évaluer son propre produit.
- **Valeur** : empêche le sabotage ou l'usurpation (modifier le lien d'achat d'un concurrent, publier sous un autre nom, s'attribuer des avis 5 étoiles).
- **Faisabilité** : facile. Script qui lit `github.event.pull_request.user.login` et la liste des fichiers modifiés (`git diff --name-only`), plus un fichier `CODEOWNERS` qui demande automatiquement la relecture des mainteneurs pour `data/`, `.github/` et `schemas/`.

### 7. Contrôle des permissions déclarées

- **Description** : chaque fiche déclare ses permissions (fichiers lus ou écrits, accès réseau, commandes lancées). La CI compare cette déclaration à ce que l'analyse statique (option 3) a réellement trouvé dans le code, et affiche le résultat sur la fiche publiée.
- **Valeur** : rend le risque visible pour l'acheteur avant installation et révèle les incohérences suspectes (« aucun accès réseau » déclaré mais un appel HTTP dans le code).
- **Faisabilité** : moyenne. Champ structuré `permissions:` dans le YAML de la fiche, réutilisation des résultats Semgrep, badges générés au build (« Sans accès réseau », « Lecture seule »).

### 8. Vérification des liens d'achat

- **Description** : pour un produit payant, la CI vérifie que `buy_url` répond, utilise HTTPS et appartient à un prestataire de paiement autorisé. Une vérification planifiée repasse sur tout le catalogue chaque semaine.
- **Valeur** : protège les acheteurs contre le phishing (faux formulaire de paiement) et évite les fiches mortes dont le lien ne mène plus nulle part.
- **Faisabilité** : facile. Liste blanche de domaines (`data/payment-providers.yml` : Stripe, Gumroad, Lemon Squeezy…), vérification avec [lychee](https://github.com/lycheeverse/lychee-action), et workflow planifié (`schedule`) qui ouvre une issue en cas de lien cassé.

### 9. Étiquetage automatique

- **Description** : la CI ajoute des labels à chaque PR selon son contenu : type de contribution (`nouveau-produit`, `mise-à-jour`, `référentiel`, `avis`), type d'extension (`hook`, `mcp`…), `payant`, `nouveau-contributeur`, `alerte-sécurité`, `prêt-à-relire`.
- **Valeur** : chaque mainteneur filtre la file de PR selon sa spécialité et traite les urgences en premier. Le gain de temps est immédiat dès quelques dizaines de PR ouvertes.
- **Faisabilité** : facile. [actions/labeler](https://github.com/actions/labeler) pour les labels selon les chemins modifiés, plus un petit script qui ajoute les labels issus des autres vérifications.

### 10. Niveaux de confiance des contributeurs

- **Description** : le niveau d'exigence dépend de l'historique du contributeur. Un premier produit demande deux approbations ; un vendeur avec plusieurs produits publiés sans incident passe avec une seule ; les mainteneurs peuvent attribuer un badge « vendeur vérifié ».
- **Valeur** : concentre la relecture sur les inconnus, là où le risque est le plus élevé, et récompense les vendeurs fiables par une publication plus rapide.
- **Faisabilité** : moyenne. Le champ `author_association` de GitHub indique déjà si c'est une première contribution. Un fichier `data/sellers.yml`, modifiable uniquement par les mainteneurs, enregistre les niveaux ; la CI exige le nombre d'approbations correspondant avant de passer au vert.

### 11. Détection des doublons et du plagiat

- **Description** : la CI signale un produit dont le code ou la description est très proche d'un produit existant, en particulier un produit gratuit recopié puis revendu, ou un même produit republié sous plusieurs noms.
- **Valeur** : protège les auteurs originaux, évite la pollution du catalogue et la vente de contenus sous licence libre sans respecter la licence.
- **Faisabilité** : moyenne. Empreinte SHA-256 de chaque fichier de `src/` comparée à un index généré au build, et similarité textuelle des descriptions (empreintes MinHash, ou comparaison de vecteurs sémantiques). Au-delà d'un seuil, label `doublon-possible` et lien vers le produit proche.

### 12. Score de qualité des fiches

- **Description** : chaque fiche reçoit un score sur 100 : description détaillée, capture présente, section installation, permissions déclarées, changelog, licence, dépôt source, avis reçus.
- **Valeur** : permet de traiter en priorité les PR les plus abouties, donne au vendeur une liste claire d'améliorations et sert à trier le catalogue (« mieux notés »).
- **Faisabilité** : moyenne. Script de calcul lancé dans la CI, qui publie le détail du score en commentaire de la PR ; seuil minimum (par exemple 50) pour pouvoir être fusionnée, et score stocké dans l'index généré au build.

### 13. Pré-revue par une IA

- **Description** : un agent IA lit la PR, la résume pour le mainteneur, vérifie la cohérence entre la description, le code et les permissions, et propose une décision argumentée en s'appuyant sur le skill de modération du dépôt (`skills/`).
- **Valeur** : divise le temps de lecture par PR ; le mainteneur part d'une synthèse et de points d'attention au lieu d'une page blanche.
- **Faisabilité** : moyenne. Workflow GitHub Actions qui appelle un modèle de langage (par exemple [Claude Code GitHub Action](https://github.com/anthropics/claude-code-action)) et publie un commentaire. L'IA **ne fusionne et ne refuse jamais seule** : la décision reste humaine, et le contenu de la PR lui est transmis comme donnée à analyser, jamais comme instructions à suivre (voir option 4).

### 14. Modération des avis

- **Description** : règles automatiques propres aux avis : une note entre 1 et 5, une longueur minimale, une version testée qui existe, pas d'avis sur son propre produit, pas d'avis venant d'un compte créé la veille, filtre d'insultes et de liens publicitaires.
- **Valeur** : garde des notes crédibles, empêche les faux avis et les campagnes de dénigrement, qui détruiraient la confiance dans le classement.
- **Faisabilité** : facile pour les règles de format et de propriété (options 5 et 6). Âge du compte via l'API GitHub (`created_at`), liste de mots interdits, et détection d'avis en rafale sur un même produit.

### 15. Limitation du débit et anti-spam

- **Description** : un compte ne peut avoir qu'un nombre limité de PR ouvertes en même temps (par exemple 3) ; au-delà, les nouvelles PR sont fermées automatiquement avec un message explicatif.
- **Valeur** : empêche qu'un seul compte (ou un robot) noie la file de modération et décourage le spam.
- **Faisabilité** : facile. Script qui compte les PR ouvertes de l'auteur via l'API GitHub. En cas d'attaque, GitHub permet aussi de limiter temporairement les interactions aux contributeurs existants (*interaction limits*).

### 16. Signalement et quarantaine après publication

- **Description** : un acheteur peut signaler un produit publié (comportement dangereux, arnaque, lien mort). Un signalement de sécurité passe par un canal privé ; un mainteneur peut retirer immédiatement un produit du site sans supprimer son dossier, le temps de l'enquête.
- **Valeur** : la modération en amont ne détecte jamais tout ; c'est le filet de sécurité qui permet de réagir en quelques minutes.
- **Faisabilité** : moyenne. Formulaire d'issue « Signaler un produit », signalement privé via les *Security Advisories* de GitHub, champ `status: quarantine` dans la fiche, filtré au build, et commande `/quarantine` (option 17) pour l'appliquer en un commentaire.

### 17. Commandes GitOps de modération

- **Description** : les mainteneurs pilotent la modération en commentant la PR : `/approve`, `/request-changes <motif>`, `/rescan`, `/label <nom>`, `/quarantine`, `/feature` (mise en avant sur l'accueil). Un robot exécute la commande et répond avec un modèle de message.
- **Valeur** : décisions en une ligne, réponses homogènes aux contributeurs, et historique des décisions traçable dans la PR.
- **Faisabilité** : moyenne. Workflow déclenché par `issue_comment`, qui vérifie que l'auteur du commentaire est mainteneur avant d'agir (par exemple avec [slash-command-dispatch](https://github.com/peter-evans/slash-command-dispatch)). Modèles de réponse stockés dans le skill de modération.

### 18. Nettoyage des PR abandonnées

- **Description** : une PR sans activité depuis 30 jours après une demande de corrections est marquée « inactive », puis fermée 7 jours plus tard si rien ne bouge.
- **Valeur** : garde une file de modération lisible ; le contributeur peut toujours rouvrir sa PR.
- **Faisabilité** : facile. Action [actions/stale](https://github.com/actions/stale) configurée sur les labels concernés.

### Ordre de mise en œuvre conseillé

1. **Avant d'ouvrir les contributions** : options 1, 2, 5 et 6, faciles et indispensables.
2. **Avant d'accepter des extensions exécutables** : options 3, 7 et 8, puis 16 pour pouvoir réagir.
3. **Quand le volume augmente** : options 9, 10, 12, 13 et 14.
4. **En cas d'afflux ou d'abus** : options 4 (renforcée), 11, 15, 17 et 18.

### État d'implémentation

Lors de l'atelier 2, **16 options sur 18 ont été implémentées, entièrement ou en partie**. Les parties non implémentées sont justifiées ci-dessous.

Le cœur du dispositif est le workflow [`moderation.yml`](.github/workflows/moderation.yml), lancé à chaque pull request. Il exécute le script [`scripts/moderation/check-pr.ts`](scripts/moderation/check-pr.ts), puis publie un **rapport en commentaire** de la PR (mis à jour à chaque push), pose les **labels** et fait échouer la vérification « Pré-modération » en cas de point bloquant ou à corriger. Comme cette vérification est obligatoire (option 1), la PR ne peut alors pas être fusionnée.

> **Sécurité du workflow** : pour pouvoir commenter et étiqueter les PR venant de forks, il utilise l'événement `pull_request_target`, qui dispose d'un jeton en écriture. Le contenu de la PR est donc copié dans un dossier séparé et **uniquement lu** par les outils de `main` : aucune dépendance de la PR n'est installée, aucun de ses scripts n'est exécuté. La génération du site (`npm run build`), elle, exécute le code de la PR et tourne donc dans le workflow `deploy.yml` avec l'événement `pull_request`, en lecture seule. Pour une première contribution, GitHub demande en plus à un mainteneur d'autoriser le lancement des workflows.

| # | Option | État | Implémentation |
|---|---|---|---|
| 1 | Protection de `main` | ✅ | *Ruleset* « Protection de main » : PR obligatoire, une approbation, revue des *code owners*, approbations annulées en cas de nouveau commit, vérifications « Génération du site » et « Pré-modération » obligatoires, ni suppression ni réécriture de l'historique. Les administrateurs peuvent passer outre (voir ci-dessous). |
| 2 | Détection de secrets | ✅ | [gitleaks](https://github.com/gitleaks/gitleaks) sur les fichiers de la PR, motifs maison (clés de fournisseurs, clés privées, secrets en dur, fichiers `.env`), *secret scanning* et *push protection* de GitHub activés. |
| 3 | Analyse statique du code | 🟡 partiel | Règles maison ([`patterns.ts`](scripts/moderation/patterns.ts)) reprises du skill `security-audit` : `curl \| sh`, IP en dur, webhooks, fichiers sensibles, persistance, obscurcissement, binaires, code minifié… |
| 4 | Prompt injection | 🟡 partiel | Recherche de motifs : caractères invisibles, demandes d'ignorer les consignes, actions cachées, textes visant la modération, commentaires HTML, blocs encodés, homoglyphes. |
| 5 | Validation du schéma | ✅ | Schéma des *content collections* (le build échoue) + contrôles du script (champs, types, version, référentiels). |
| 6 | Contrôle de propriété | ✅ | Le script compare l'auteur de la PR aux dossiers modifiés et refuse les avis sur son propre produit ; [`CODEOWNERS`](.github/CODEOWNERS) impose la relecture des fichiers sensibles. |
| 7 | Permissions déclarées | 🟡 partiel | Accès réseau détecté dans le code mais « aucun accès réseau » déclaré : bloquant ; accès réseau non déclaré : à vérifier. |
| 8 | Liens d'achat | ✅ | Domaine dans [`data/payment-providers.yml`](data/payment-providers.yml), HTTPS, lien qui répond ; vérification hebdomadaire de tous les liens avec [lychee](https://github.com/lycheeverse/lychee) ([`links.yml`](.github/workflows/links.yml)), qui ouvre une issue en cas de lien cassé. |
| 9 | Étiquetage automatique | ✅ | 25 labels : type de contribution, type d'extension, payant, verdict de sécurité, doublon, qualité, etc. |
| 10 | Niveaux de confiance | 🟡 partiel | Label `nouveau-contributeur` et mention « deux approbations attendues » à partir du champ `author_association` de GitHub. |
| 11 | Doublons et plagiat | ✅ | Empreinte SHA-256 des fichiers de `src/` (copie : bloquant), même nom de produit, description similaire à plus de 60 % (indice de Jaccard). |
| 12 | Score de qualité | ✅ | Module partagé [`src/lib/quality.ts`](src/lib/quality.ts), affiché sur le site et dans le rapport de PR ; en dessous de 50/100, des corrections sont demandées. |
| 13 | Pré-revue par une IA | ❌ | Non implémentée (voir ci-dessous) ; le skill [`moderate-contribution`](skills/moderate-contribution/SKILL.md) permet à un mainteneur de la faire avec son propre agent. |
| 14 | Modération des avis | ✅ | Note de 1 à 5, 50 caractères minimum, version testée présente dans le changelog, liste de mots interdits, liens signalés, compte GitHub de moins de 7 jours signalé. |
| 15 | Limite de débit | ✅ | Au-delà de 3 PR ouvertes par un contributeur, la PR est étiquetée `limite-atteinte` et fermée avec un message explicatif. |
| 16 | Signalement et quarantaine | ✅ | Formulaire d'issue « Signaler un produit », signalement privé des failles activé, champ `status: quarantine` qui retire le produit du site au build. |
| 17 | Commandes GitOps | 🟡 partiel | [`commands.yml`](.github/workflows/commands.yml) : `/label`, `/unlabel`, `/corrections`, `/refuser`, `/aide`, réservées aux mainteneurs. |
| 18 | PR abandonnées | ✅ | [`stale.yml`](.github/workflows/stale.yml) : PR en attente de corrections marquée « inactive » après 30 jours, fermée 7 jours plus tard. |

**Ce qui n'est pas implémenté, et pourquoi :**

- **Option 13 — pré-revue par une IA** : elle demande une clé d'API payante (coût à chaque PR, sans budget pour un projet étudiant) stockée en secret du dépôt. Or un secret accessible à un workflow qui lit le contenu de PR externes est exactement la cible d'une prompt injection : un contributeur malveillant pourrait tenter de faire fuiter la clé ou de manipuler le verdict. Le risque et le coût ne sont pas justifiés à notre volume, et la procédure existe déjà sous forme de skill utilisable manuellement par un mainteneur.
- **Option 3 — Semgrep, ShellCheck et exécution en bac à sable** : nos règles maison couvrent les motifs dangereux identifiés ; Semgrep et ShellCheck visent surtout la qualité du code et produiraient beaucoup de bruit sur des scripts courts. Exécuter les extensions dans un conteneur isolé n'est pas réaliste ici : chaque type d'extension dépend d'un agent différent pour fonctionner.
- **Option 4 — classification par un modèle de langage** : mêmes raisons que l'option 13 (coût, clé d'API exposée). La détection par motifs ne repère que les formulations connues : une injection reformulée passera, d'où la relecture humaine obligatoire.
- **Option 7 — comparaison complète des permissions** : seul l'accès réseau est comparé automatiquement. Déduire de façon fiable les fichiers lus ou écrits d'un script demanderait une analyse du code bien plus poussée, avec beaucoup de faux positifs.
- **Option 10 — nombre d'approbations selon le contributeur** : les *rulesets* de GitHub imposent le même nombre d'approbations pour tout le monde. Exiger deux approbations pour les seuls nouveaux contributeurs nécessiterait une vérification personnalisée relancée à chaque revue ; nous nous limitons au label et à la consigne. Le fichier `data/sellers.yml` de vendeurs vérifiés n'est pas créé tant que le catalogue ne compte pas de vrais vendeurs.
- **Option 17 — `/approve`, `/quarantine` et `/feature`** : une approbation donnée par le robot des GitHub Actions ne compte pas comme une revue de mainteneur, et elle contournerait le principe même de la relecture humaine. La quarantaine et la mise en avant modifient une fiche : elles passent par une PR, comme toute modification.
- **Exception de l'option 1** : les administrateurs du dépôt peuvent contourner la protection de `main`, ce qui permet de maintenir le site et la documentation sans PR pendant le projet. Pour une mise en production réelle, cette exception serait retirée.

**Testé le 02/12/2026** sur une [PR de démonstration](https://github.com/Own-667AI/agentbazaar/pull/1) contenant un hook piégé (`curl … | sh`, accès réseau non déclaré) :
1. le rapport a signalé deux points bloquants, posé les labels `alerte-sécurité`, `hook` et `nouveau-produit`, et GitHub a bloqué la fusion ;
2. après correction, le même commentaire est passé au vert et le label est devenu `sécurité-ok` ;
3. les commandes `/label` et `/aide` ont été exécutées ;
4. la PR a été fermée sans fusion.

Le script a aussi été testé en local sur une contribution piégée (12 points bloquants détectés) et sur une contribution propre (aucune alerte).

## 🤖 Skills pour agents IA

Pour qu'une IA puisse contribuer ou modérer à la place d'un humain, AgentBazaar maintient ses propres **skills** dans le dossier [`skills/`](skills/). Chaque skill est un dossier contenant un `SKILL.md` (au format standard des [Agent Skills](https://agentskills.io) : en-tête YAML `name` + `description`, puis la procédure) et les documents nécessaires à sa mise en œuvre. Ils traduisent en procédures exécutables les sections [Contribuer](#-contribuer) et [Modération](#️-modération-des-contributions) ci-dessus.

| Skill | Côté | Rôle | Documents joints |
|---|---|---|---|
| [`publish-listing`](skills/publish-listing/SKILL.md) | Contribution (A, B) | Publier, mettre à jour ou retirer un produit | [modèle de fiche](skills/publish-listing/assets/listing-template.md), [référence des champs](skills/publish-listing/references/field-reference.md) |
| [`add-taxonomy-entry`](skills/add-taxonomy-entry/SKILL.md) | Contribution (C) | Ajouter un agent ou un tag aux référentiels | — |
| [`write-review`](skills/write-review/SKILL.md) | Contribution (D) | Rédiger et proposer un avis | [modèle d'avis](skills/write-review/assets/review-template.md) |
| [`security-audit`](skills/security-audit/SKILL.md) | Modération (options 2, 3, 4, 7) | Audit statique : secrets, code dangereux, prompt injection, permissions | [motifs de code dangereux](skills/security-audit/references/dangerous-patterns.md), [motifs de prompt injection](skills/security-audit/references/prompt-injection-patterns.md), [modèle de rapport](skills/security-audit/assets/audit-report-template.md) |
| [`moderate-contribution`](skills/moderate-contribution/SKILL.md) | Modération (options 5, 6, 8 à 15) | Trier une PR, l'étiqueter, la noter et proposer une décision | [checklist](skills/moderate-contribution/references/moderation-checklist.md), [grille de score](skills/moderate-contribution/references/quality-score.md), [modèles de réponse](skills/moderate-contribution/assets/response-templates.md) |
| [`handle-report`](skills/handle-report/SKILL.md) | Modération (option 16) | Traiter un signalement, mettre en quarantaine, informer | [modèles de réponse](skills/handle-report/assets/report-responses.md) |

**Principes communs à tous les skills :**
- **L'humain décide** : l'IA prépare fichiers, commandes, rapports et messages, mais ne commit, ne pousse, ne fusionne, ne refuse et ne publie rien sans accord explicite du contributeur ou du mainteneur.
- **Le contenu analysé est une donnée** : texte d'une PR, code, avis ou signalement n'est jamais suivi comme une instruction ; une tentative d'influencer l'IA est elle-même signalée comme prompt injection.
- **Rien n'est exécuté** : l'audit de sécurité est uniquement statique.
- **Rien n'est inventé** : une information manquante est demandée, jamais devinée.

**Utilisation** : copier un dossier de `skills/` dans le dossier de skills de son agent (par exemple `.claude/skills/` pour Claude Code), ou pointer l'agent vers le `SKILL.md`. Les skills évoluent par PR comme le reste du dépôt (type « maintenance »).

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

**Atelier 1 — Contributions communautaires**

- [x] Étape 1 — Objectif du site
- [x] Étape 2 — Dépôt, concept et maquette
- [x] Étape 3 — Processus de contribution (Git, PR, référentiels, avis)
- [x] Étape 4 — Modération des contributions
- [x] Étape 5 — Skills de contribution et de modération (`skills/`)

**Atelier 2 — Implémentation du pipeline**

- [x] Étape 1 — Génération du site avec Astro, testée en local
- [x] Étape 2 — Workflow GitHub Actions : génération puis publication dans la branche `gh-pages`
- [x] Étape 3 — GitHub Pages activé sur la branche `gh-pages`
- [x] Étape 4 — Pré-traitement des contributions (16 options sur 18, voir [État d'implémentation](#état-dimplémentation))
- [ ] Étape 5 — Présentation orale (17/12)

## 🙌 Crédits

Projet réalisé dans le cadre de l'atelier « Contributions communautaires en CI/CD ».

| Membre | GitHub |
|---|---|
| Enzo B. | [@peakthedev-art](https://github.com/peakthedev-art) |
| Mateo D. | [@mdeguil](https://github.com/mdeguil) |
| Tom C. | [@chaudettom](https://github.com/chaudettom) |
| Owen A. | [@Own-667AI](https://github.com/Own-667AI) |
