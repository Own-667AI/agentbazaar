# Modèles de réponse aux contributions

Remplace chaque `<…>`, supprime les lignes sans objet, reste courtois et précis. Une réponse cite toujours **ce qui doit changer** et **où**.

---

## `approuvee`

Merci @<auteur> pour cette contribution ! 🎉

Tous les contrôles sont au vert :
- vérifications automatiques ✅
- audit de sécurité : `<ok>` ✅
- score de qualité : **<score>/100**

<Suggestions facultatives pour améliorer la fiche, ou supprimer cette ligne.>

<Produit : « Le produit apparaîtra sur le site au prochain déploiement, après fusion. » / Avis : « Votre avis sera visible sur la fiche après fusion. »>

---

## `corrections`

Merci @<auteur> pour cette contribution ! Quelques points sont à corriger avant de pouvoir la publier :

| | Fichier | Ce qu'il faut corriger |
|---|---|---|
| 1 | `<chemin>` | <correction attendue> |
| 2 | `<chemin>` | <correction attendue> |

Poussez simplement de nouveaux commits sur la même branche : la PR et les vérifications se mettront à jour automatiquement. Le guide complet est dans la section [Contribuer](https://github.com/Own-667AI/agentbazaar#-contribuer) du README.

---

## `scinder`

Merci @<auteur> ! Cette PR regroupe plusieurs contributions (<liste>). Pour faciliter la relecture et l'historique, une PR ne doit contenir qu'une seule contribution.

Pouvez-vous la découper en <n> PR distinctes ?
1. <contribution 1>
2. <contribution 2>

<Si un ajout au référentiel est concerné : « Commencez par la PR du référentiel : la fiche qui l'utilise pourra être fusionnée ensuite. »>

---

## `refusee`

Bonjour @<auteur>,

Nous ne pouvons pas accepter cette contribution, pour la raison suivante :

> <motif factuel : code qui envoie des données vers un serveur externe sans le déclarer / copie du produit <lien> / contenu publicitaire / modification du dossier d'un autre vendeur…>

<Si le refus est corrigible : « Si vous pensez qu'il s'agit d'une erreur ou souhaitez proposer une version corrigée, vous pouvez ouvrir une nouvelle PR en tenant compte de ce point. »>

Cette PR va être fermée. Merci de votre compréhension.

---

## `escalade`

@<mainteneur-1> @<mainteneur-2> : cette PR nécessite un second avis avant décision.

- **Point de doute** : <description>
- **Fichiers concernés** : `<chemin:ligne>`
- **Rapport de sécurité** : <lien vers le commentaire d'audit>

@<auteur>, merci pour votre patience : la relecture prendra un peu plus de temps.

---

## `limite-atteinte`

Merci @<auteur> pour votre enthousiasme ! Pour garder une file de relecture équitable, chaque contributeur peut avoir au maximum **3 PR ouvertes** en même temps.

Cette PR est fermée pour l'instant : vous pourrez la rouvrir dès que l'une de vos PR en cours aura été fusionnée ou fermée.
