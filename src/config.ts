// Réglages globaux du site.
export const REPO_URL = 'https://github.com/Own-667AI/agentbazaar';
export const REPO_BRANCH = 'main';

export const TYPE_INFO = {
  skill: { label: 'Skill', plural: 'Skills', icon: 'auto_awesome', blurb: 'Procédures et savoir-faire documentés que l\'agent charge à la demande.' },
  hook: { label: 'Hook', plural: 'Hooks', icon: 'webhook', blurb: 'Scripts déclenchés avant ou après une action de l\'agent : lint, secrets, tests.' },
  command: { label: 'Commande', plural: 'Commandes', icon: 'terminal', blurb: 'Raccourcis du type /review ou /changelog qui lancent une tâche complète.' },
  agent: { label: 'Sous-agent', plural: 'Sous-agents', icon: 'smart_toy', blurb: 'Agents spécialisés avec leur propre prompt et leurs outils.' },
  mcp: { label: 'Serveur MCP', plural: 'Serveurs MCP', icon: 'dns', blurb: 'Connecteurs Model Context Protocol vers des bases, API et outils.' },
  plugin: { label: 'Plugin', plural: 'Plugins', icon: 'extension', blurb: 'Packs qui regroupent skills, hooks, commandes et agents.' },
} as const;

export type ListingType = keyof typeof TYPE_INFO;
