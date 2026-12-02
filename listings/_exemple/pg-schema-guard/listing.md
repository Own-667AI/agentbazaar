---
name: pg-schema-guard
title: PG Schema Guard
type: mcp
targets: [claude-code, cursor, windsurf]
version: 2.4.1
license: Proprietary
price: 19
currency: EUR
buy_url: https://buy.stripe.com/exemple
author: _exemple
summary: Vérifie les migrations SQL sur un schéma PostgreSQL avant que l'agent n'applique un changement destructif.
tags: [database, security]
---

## Description

Fiche d'exemple (produit fictif repris de la maquette).

Quand un agent écrit une migration Prisma, Drizzle ou SQL brute, il vérifie rarement
le nombre de lignes des tables ou les verrous qu'elle va poser. PG Schema Guard expose
un serveur MCP en lecture seule qui lance `EXPLAIN` et estime l'impact des verrous
avant toute exécution.

## Installation

1. Acheter la licence via le bouton « Acheter ».
2. Ajouter le serveur dans la configuration MCP de l'agent, avec une URL de base de
   données en lecture seule dans `PG_READONLY_URL`.

## Permissions requises

- Réseau : connexion à la base PostgreSQL indiquée dans `PG_READONLY_URL`, en lecture seule.
- Aucun accès aux fichiers.

## Changelog

- **2.4.1** : correction de l'estimation des verrous sur les tables partitionnées.
- **2.4.0** : outil `estimate_lock_risk`.
- **2.0.0** : passage au protocole MCP.
