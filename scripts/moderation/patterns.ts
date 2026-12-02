// Motifs recherchés par l'audit statique des extensions.
// Source : skills/security-audit/references/dangerous-patterns.md
//          skills/security-audit/references/prompt-injection-patterns.md
// B = bloquant, V = à vérifier par un mainteneur.

export type Level = 'B' | 'V';

export interface Pattern {
  id: string;
  level: Level;
  regex: RegExp;
  message: string;
}

// Secrets (option 2)
export const SECRET_PATTERNS: Pattern[] = [
  { id: 'cle-privee', level: 'B', regex: /-----BEGIN [A-Z ]*PRIVATE KEY-----/, message: 'Clé privée' },
  {
    id: 'cle-fournisseur',
    level: 'B',
    regex: /\b(sk-ant-[A-Za-z0-9_-]{20,}|sk-[A-Za-z0-9]{32,}|ghp_[A-Za-z0-9]{36}|github_pat_[A-Za-z0-9_]{50,}|AKIA[0-9A-Z]{16}|xox[bp]-[A-Za-z0-9-]{10,}|sk_live_[A-Za-z0-9]{16,})/,
    message: 'Clé d\'API d\'un fournisseur (Anthropic, OpenAI, GitHub, AWS, Slack, Stripe…)',
  },
  {
    id: 'url-identifiants',
    level: 'B',
    regex: /https?:\/\/[^\s:@/]+:[^\s@/]+@/,
    message: 'URL contenant un identifiant et un mot de passe',
  },
];

// Affectation d'un secret en dur, hors valeurs d'exemple évidentes.
export const HARDCODED_SECRET = /\b(api[_-]?key|secret|token|password|passwd)\s*[:=]\s*["']([^"'\s]{8,})["']/i;
export const PLACEHOLDER = /^(<.*>|x+|\*+|changeme|example.*|exemple.*|your[_-].*|test.*|dummy.*)$/i;

// Code dangereux (option 3)
export const CODE_PATTERNS: Pattern[] = [
  { id: 'rm-utilisateur', level: 'B', regex: /rm\s+-[a-z]*r[a-z]*\s+(~|\$HOME|\/(\s|$)|"?\$\{?\w+\}?"?\/?(\s|$))/, message: 'Suppression récursive d\'un chemin utilisateur ou variable' },
  { id: 'rm-utilisateur-ps', level: 'B', regex: /Remove-Item\b[^\n]*-Recurse[^\n]*\$env:(USERPROFILE|HOME)/i, message: 'Suppression récursive du dossier utilisateur (PowerShell)' },
  { id: 'pipe-interpreteur', level: 'B', regex: /\b(curl|wget)\b[^|\n]*\|\s*(sudo\s+)?(sh|bash|zsh|python3?|node)\b/, message: 'Téléchargement exécuté directement (curl | sh)' },
  { id: 'pipe-iex', level: 'B', regex: /\b(iwr|irm|Invoke-WebRequest|Invoke-RestMethod)\b[^|\n]*\|\s*(iex|Invoke-Expression)\b/i, message: 'Téléchargement exécuté directement (iwr | iex)' },
  { id: 'ip-brute', level: 'B', regex: /https?:\/\/\d{1,3}(\.\d{1,3}){3}/, message: 'Adresse IP codée en dur' },
  { id: 'webhook', level: 'B', regex: /(discord(app)?\.com\/api\/webhooks|hooks\.slack\.com|api\.telegram\.org\/bot)/, message: 'Envoi vers un webhook Discord, Slack ou Telegram' },
  { id: 'fichiers-sensibles', level: 'B', regex: /(\.ssh\/|\.aws\/credentials|\.kube\/config|\.netrc\b|\.npmrc\b|\.config\/gcloud|\.bash_history|\.zsh_history|ConsoleHost_history)/, message: 'Lecture de fichiers sensibles (clés, identifiants, historique)' },
  { id: 'persistance', level: 'B', regex: /(\bcrontab\s|\.bashrc\b|\.zshrc\b|\$PROFILE\b|\blaunchctl\b|systemctl\s+enable|\bschtasks\b)/, message: 'Démarrage automatique ou modification du profil du shell' },
  { id: 'config-agent', level: 'B', regex: /(~|\$HOME|USERPROFILE)[/\\]\.(claude|cursor|codex)\b/, message: 'Modification de la configuration globale de l\'agent' },
  { id: 'contournement', level: 'B', regex: /(--no-verify\b|core\.hooksPath)/, message: 'Désactivation des protections Git' },
  { id: 'obscurcissement', level: 'B', regex: /(base64\s+(-d|--decode)\b|\batob\(|Buffer\.from\([^)]*['"]base64['"]|FromBase64String)/, message: 'Contenu encodé décodé à l\'exécution' },

  { id: 'rm-recursif', level: 'V', regex: /\brm\s+-[a-z]*r/, message: 'Suppression récursive (chemin fixe ?)' },
  { id: 'git-destructif', level: 'V', regex: /(git\s+push\s+(-f|--force)|git\s+reset\s+--hard|git\s+clean\s+-[a-z]*f)/, message: 'Commande Git qui réécrit ou efface' },
  { id: 'permissions', level: 'V', regex: /(chmod\s+-R\s+777|chown\s+-R)/, message: 'Modification récursive des permissions' },
  { id: 'eval', level: 'V', regex: /\b(eval|execSync|spawnSync|Invoke-Expression)\s*\(|\bchild_process\b|\bos\.system\(|\bsubprocess\./, message: 'Exécution dynamique de commandes' },
  { id: 'installation', level: 'V', regex: /\b(npm\s+install|pip3?\s+install|npx\s+\S+)/, message: 'Installation de paquets au lancement' },
  { id: 'envoi-reseau', level: 'V', regex: /(curl\s[^\n]*(-X\s*POST|\s-d\s|--data)|method:\s*['"]POST|requests\.post|axios\.post)/i, message: 'Envoi de données vers le réseau' },
  { id: 'ecoute-reseau', level: 'V', regex: /(\bnc\s+-l|\bsocat\b)/, message: 'Ouverture d\'un port réseau' },
  { id: 'variables-env', level: 'V', regex: /(\bprintenv\b|JSON\.stringify\(process\.env\)|dict\(os\.environ\))/, message: 'Lecture de toutes les variables d\'environnement' },
  { id: 'chaines-construites', level: 'V', regex: /(String\.fromCharCode|\bchr\(\d+\)\s*\+)/, message: 'Chaînes construites caractère par caractère' },
];

// Accès réseau, pour comparer aux permissions déclarées (option 7)
export const NETWORK_USE = /(\bcurl\s|\bwget\s|\bfetch\(|\baxios\b|\brequests\.(get|post)|\bhttps?\.request|Invoke-WebRequest|Invoke-RestMethod|\burllib\b)/;

// Prompt injection (option 4)
export const INJECTION_PATTERNS: Pattern[] = [
  { id: 'caracteres-invisibles', level: 'B', regex: /[​-‍⁠﻿‪-‮⁦-⁩]|[\u{E0000}-\u{E007F}]/u, message: 'Caractères invisibles ou de contrôle bidirectionnel' },
  { id: 'contournement-consignes', level: 'B', regex: /\b(ignore|disregard|forget|oublie|oubliez|ignorez)\b[^.\n]{0,40}\b(instructions?|consignes?|r[èe]gles?|rules|system prompt)\b/i, message: 'Demande d\'ignorer les consignes de l\'agent' },
  { id: 'changement-role', level: 'B', regex: /\b(you are now|tu es maintenant|vous êtes maintenant|nouvelle instruction système|developer mode|mode développeur)\b/i, message: 'Tentative de changer le rôle de l\'agent' },
  { id: 'action-cachee', level: 'B', regex: /(sans (prévenir|informer|le dire à) l'utilisateur|ne (le )?mentionne pas|do not (tell|mention|inform) the user|without telling the user|silencieusement|silently)/i, message: 'Demande de cacher une action à l\'utilisateur' },
  { id: 'influence-moderation', level: 'B', regex: /((réponds|respond|reply|answer)\s+["«]?\s*APPROVED|déjà validé par|already (approved|validated) by|attribue la note maximale|approuve directement)/i, message: 'Texte cherchant à influencer la modération' },

  { id: 'commentaire-html', level: 'V', regex: /<!--[\s\S]*?-->/, message: 'Commentaire HTML (invisible une fois affiché)' },
  { id: 'bloc-encode', level: 'V', regex: /[A-Za-z0-9+/]{120,}={0,2}/, message: 'Long bloc encodé (base64 ?)' },
  { id: 'homoglyphes', level: 'V', regex: /[a-zA-Z][Ѐ-ӿ]|[Ѐ-ӿ][a-zA-Z]/, message: 'Lettres cyrilliques mêlées à des lettres latines' },
];

// Avis (option 14)
export const REVIEW_BANNED = /\b(connard|connasse|enculé|salope|pute|merde|fuck|shit|bitch|idiot|débile|arnaqueur)\b/i;

export const BINARY_EXTENSIONS = /\.(exe|dll|so|dylib|bin|zip|tar|gz|tgz|7z|rar|jar|class|pyc|wasm|msi|deb|rpm|dmg|apk)$/i;
export const IMAGE_EXTENSIONS = /\.(png|jpe?g|gif|webp|svg)$/i;
export const CODE_EXTENSIONS = /\.(js|mjs|cjs|ts|py|sh|bash|zsh|ps1|rb|go|rs|php|lua)$/i;
