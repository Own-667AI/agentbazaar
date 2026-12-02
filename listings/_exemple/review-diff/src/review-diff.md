---
description: Relit le diff indexé et signale les problèmes de sécurité et de performance.
---

Relis uniquement les changements de `git diff --staged`. Ne modifie aucun fichier.

Pour chaque problème trouvé, indique le fichier, la ligne, la gravité (haute, moyenne,
basse) et une correction proposée. Vérifie en particulier :

1. injections (SQL, commandes shell, HTML) ;
2. secrets ou identifiants ajoutés au code ;
3. requêtes exécutées dans une boucle (N+1) ;
4. accès concurrents à une ressource partagée sans protection.

Termine par un résumé d'une ligne : nombre de problèmes par gravité.
