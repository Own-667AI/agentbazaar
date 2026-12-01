# Modèles de réponse aux signalements

Remplace chaque `<…>`. Reste factuel : on décrit ce qui a été constaté, pas des intentions supposées.

---

## `accuse-reception` (au signaleur)

Merci @<signaleur> pour ce signalement. Nous l'avons classé au niveau **<critique|élevé|moyen|faible>** et nous l'examinons<, avec une première réponse sous <délai>>.

<Si critique : « Par précaution, le produit est temporairement retiré du catalogue pendant notre analyse. »>

---

## `quarantaine` (au vendeur)

Bonjour @<vendeur>,

Suite au signalement <#n | reçu en privé>, votre produit **<produit> v<version>** est temporairement retiré du catalogue (quarantaine). Son dossier et son historique sont conservés.

**Constat** :
> <fait vérifié, avec fichier et ligne : « src/hook.sh:12 envoie le contenu de .env vers https://… », non déclaré dans les permissions>

**Pour lever la quarantaine** : proposez une version corrigée (PR de mise à jour avec `version` augmentée et `## Changelog` expliquant la correction). Elle repassera l'audit de sécurité.

Sans réponse sous **14 jours**, le produit sera retiré définitivement.

---

## `contact-vendeur` (niveau moyen ou faible)

Bonjour @<vendeur>,

Un utilisateur signale le problème suivant sur **<produit>** :
> <résumé factuel>

Pouvez-vous le corriger par une PR de mise à jour ? Le produit reste visible en attendant<, sauf si le problème persiste au-delà de <délai>>.

---

## `resolu` (au signaleur et au vendeur)

Le signalement est résolu : <version corrigée v<version> publiée | lien corrigé | information mise à jour>. <La quarantaine est levée.> Merci à @<signaleur> pour le signalement et à @<vendeur> pour la correction.

---

## `retrait-definitif`

Le produit **<produit>** a été retiré définitivement du catalogue.

**Motif** : <malveillance avérée | absence de correction sous 14 jours>.

<Si critique : « Si vous avez installé une version entre v<x> et v<y>, désinstallez-la et <action recommandée : régénérer les clés concernées, vérifier tel fichier>. »>

---

## `non-confirme`

Merci @<signaleur>. Après vérification de **<produit> v<version>**, nous n'avons pas pu confirmer le problème :
> <ce qui a été vérifié et constaté>

Si vous disposez d'éléments supplémentaires (étapes de reproduction, extrait de log sans donnée sensible), n'hésitez pas à rouvrir l'issue.
