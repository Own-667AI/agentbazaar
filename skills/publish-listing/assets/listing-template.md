---
# --- Obligatoire ---
name: git-commit-guardian          # identifiant unique, kebab-case, = nom du dossier
title: Git Commit Guardian         # nom affiché sur le site
type: hook                         # skill | hook | command | agent | mcp | plugin
targets: [claude-code, cursor]     # valeurs de data/agents.yml
version: 1.2.0                     # versionnage sémantique
license: MIT
price: 0                           # 0 = gratuit
author: _exemple                   # votre pseudo GitHub = nom du dossier parent
summary: Bloque les commits contenant un secret avant que l'agent ne les pousse.

# --- Obligatoire si price > 0 ---
# currency: EUR
# buy_url: https://buy.stripe.com/exemple

# --- Optionnel ---
tags: [git, security]              # valeurs de data/tags.yml
repository: https://github.com/exemple/git-commit-guardian
preview: preview.png
---

## Description

Git Commit Guardian est un hook exécuté avant chaque commit proposé par l'agent.
Il refuse le commit s'il détecte une clé API, un mot de passe ou un fichier `.env`,
et indique à l'agent quel fichier corriger.

## Installation

1. Copier le contenu de `src/` dans le dossier de hooks de votre agent.
2. Déclarer le hook dans la configuration de l'agent (voir `src/README.md`).

## Permissions requises

- Lecture des fichiers indexés par Git.
- Aucun accès réseau.

## Changelog

- **1.2.0** : détection des fichiers `.env.*`.
- **1.1.0** : message d'erreur expliquant comment corriger.
- **1.0.0** : première version.
