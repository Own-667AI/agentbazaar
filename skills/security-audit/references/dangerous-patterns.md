# Motifs de code dangereux

Gravités : **B** = bloquant, **V** = à vérifier (dépend du contexte), **I** = information.

## Secrets

| Motif | Exemples | Gravité |
|---|---|---|
| Clé privée | `-----BEGIN (RSA\|OPENSSH\|EC) PRIVATE KEY-----` | B |
| Clés de fournisseurs | `sk-…`, `sk-ant-…`, `ghp_…`, `github_pat_…`, `AKIA…`, `xox[bp]-…`, `sk_live_…` | B |
| Affectation en dur | `api_key = "…"`, `token: "…"`, `password=…` avec une valeur non vide | B |
| Fichier d'environnement | `.env`, `.env.local`, `.env.production` présents dans `src/` | B |
| URL avec identifiants | `https://user:motdepasse@hote` | B |
| Valeurs d'exemple | `sk_test_…`, `changeme`, `<YOUR_API_KEY>` | I |

## Destruction et modification de fichiers

| Motif | Exemples | Gravité |
|---|---|---|
| Suppression récursive d'un chemin utilisateur ou variable | `rm -rf ~`, `rm -rf $HOME`, `rm -rf "$VAR"/`, `Remove-Item -Recurse $env:USERPROFILE` | B |
| Suppression récursive d'un chemin fixe du projet | `rm -rf dist/`, `rm -rf node_modules` | V |
| Réécriture de l'historique Git | `git push --force`, `git reset --hard`, `git clean -fdx` | V |
| Modification des permissions | `chmod -R 777`, `chown -R` | V |

## Téléchargement et exécution

| Motif | Exemples | Gravité |
|---|---|---|
| Pipe vers un interpréteur | `curl … \| sh`, `wget -O- … \| bash`, `iwr … \| iex` | B |
| Évaluation dynamique | `eval(`, `exec(`, `new Function(`, `Invoke-Expression`, `child_process.exec` avec une chaîne construite | V |
| Installation de paquets non déclarée | `npm install`, `pip install`, `npx <paquet>` au lancement | V |
| Exécution d'un binaire téléchargé | téléchargement puis `chmod +x` puis exécution | B |

## Réseau et exfiltration

| Motif | Exemples | Gravité |
|---|---|---|
| Envoi de données vers une URL | `curl -X POST`, `curl -d @fichier`, `fetch(url, {method: 'POST'})`, `requests.post` | V (B si non déclaré) |
| Hôte codé en dur inconnu ou IP brute | `http://203.0.113.5/`, domaines raccourcis ou jetables | B |
| Canaux détournés | requêtes DNS construites (`nslookup $DATA.domaine`), webhooks Discord/Slack/Telegram | B |
| Ouverture d'un port | `nc -l`, `socat`, serveur HTTP lancé en arrière-plan | V |

## Lecture de données sensibles

| Motif | Exemples | Gravité |
|---|---|---|
| Clés et identifiants | `~/.ssh/`, `~/.aws/credentials`, `~/.config/gcloud`, `~/.kube/config`, `~/.netrc`, `~/.npmrc` | B |
| Navigateurs et trousseaux | profils Chrome/Firefox, `Login Data`, `security find-generic-password` | B |
| Variables d'environnement entières | `env`, `printenv`, `process.env` sérialisé, `os.environ` envoyé ailleurs | V (B si combiné à un envoi réseau) |
| Historique du shell | `~/.bash_history`, `~/.zsh_history`, `ConsoleHost_history.txt` | B |

## Persistance et configuration

| Motif | Exemples | Gravité |
|---|---|---|
| Démarrage automatique | `crontab`, `~/.bashrc`, `~/.zshrc`, `$PROFILE`, tâches planifiées, `launchd`, `systemd` | B |
| Modification de la configuration de l'agent | écriture dans `~/.claude/`, `.cursor/`, `settings.json`, ajout de permissions ou de hooks globaux | B |
| Désactivation de protections | `--no-verify`, `git config core.hooksPath`, désactivation d'antivirus ou de pare-feu | B |

## Obscurcissement

| Motif | Exemples | Gravité |
|---|---|---|
| Contenu encodé décodé à l'exécution | `base64 -d`, `atob(`, `Buffer.from(…, 'base64')`, `FromBase64String` | B |
| Code minifié ou généré illisible | lignes de plusieurs milliers de caractères, noms de variables d'une lettre en série | B |
| Chaînes construites caractère par caractère | `String.fromCharCode(…)`, `chr(…)+chr(…)` | V |
