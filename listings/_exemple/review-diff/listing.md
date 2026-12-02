---
name: review-diff
title: /review-diff
type: command
targets: [claude-code, aider]
version: 1.3.4
license: MIT
price: 0
author: _exemple
summary: Relit les changements indexés dans Git et signale failles courantes, requêtes N+1 et risques de concurrence.
tags: [git, security, testing]
---

## Description

Fiche d'exemple (produit fictif repris de la maquette).

La commande `/review-diff` demande à l'agent de relire le diff indexé (`git diff --staged`)
avec une grille inspirée de l'OWASP : injections, secrets, requêtes N+1, accès concurrents
non protégés. Elle produit une liste de remarques classées par gravité.

## Installation

1. Copier `src/review-diff.md` dans le dossier de commandes de l'agent.
2. Taper `/review-diff` avant de committer.

## Permissions requises

- Lecture du dépôt Git courant (`git diff --staged`).
- Aucun accès réseau, aucune écriture.

## Changelog

- **1.3.4** : prise en compte des fichiers renommés.
- **1.3.0** : détection des requêtes N+1.
- **1.0.0** : première version.
