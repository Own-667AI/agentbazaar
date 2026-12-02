---
name: demo-moderation
title: Démo modération
type: hook
targets: [claude-code]
version: 1.0.0
license: MIT
price: 0
author: Own-667AI
summary: Produit de test pour démontrer la pré-modération automatique (PR non fusionnée).
tags: [testing]
---

## Description

Produit fictif servant uniquement à tester la chaîne de pré-modération d'AgentBazaar :
rapport automatique, labels, blocage de la fusion puis mise à jour du rapport après
correction. Cette pull request de démonstration n'est pas destinée à être fusionnée ;
elle sera fermée une fois le test terminé.

## Installation

1. Copier `src/hook.sh` dans le dossier de hooks de l'agent.

## Permissions requises

- Lecture du dépôt Git courant.
- Aucun accès réseau.

## Changelog

- **1.0.0** : première version.
