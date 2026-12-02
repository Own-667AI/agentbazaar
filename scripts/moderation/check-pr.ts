// Pré-modération d'une pull request AgentBazaar.
//
// Analyse statique uniquement : le contenu de la PR est LU, jamais exécuté.
// Le script est lancé depuis la branche main (code de confiance) sur une copie
// des fichiers de la PR. Voir .github/workflows/moderation.yml.
//
// Usage :
//   node scripts/moderation/check-pr.ts --root <copie-de-la-PR> --files <fichiers-modifiés.txt>
//        --author <pseudo> --association <OWNER|COLLABORATOR|...> --open-prs <n> --out <dossier>
//        [--base <copie-de-main>] [--offline]
//
// Sorties dans --out : report.md (commentaire de PR), labels.txt, decision.txt.
// Code de sortie : 1 si un contrôle bloquant (B) ou une correction (C) est trouvé.

import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import { parse as parseYaml } from 'yaml';
import { QUALITY_THRESHOLD, qualityScore, sections, total, type ScoreLine } from '../../src/lib/quality.ts';
import {
  BINARY_EXTENSIONS,
  CODE_EXTENSIONS,
  CODE_PATTERNS,
  HARDCODED_SECRET,
  IMAGE_EXTENSIONS,
  INJECTION_PATTERNS,
  NETWORK_USE,
  PLACEHOLDER,
  REVIEW_BANNED,
  SECRET_PATTERNS,
  type Pattern,
} from './patterns.ts';

// ---------------------------------------------------------------- arguments

const args = new Map<string, string>();
for (let i = 2; i < process.argv.length; i++) {
  const key = process.argv[i].replace(/^--/, '');
  const next = process.argv[i + 1];
  if (next === undefined || next.startsWith('--')) args.set(key, 'true');
  else args.set(key, process.argv[++i]);
}
const ROOT = args.get('root') ?? '.';
const BASE = args.get('base'); // état de main, pour distinguer nouveau produit et mise à jour
const AUTHOR = (args.get('author') ?? '').toLowerCase();
const ASSOCIATION = args.get('association') ?? 'NONE';
const OPEN_PRS = Number(args.get('open-prs') ?? '1');
const OUT = args.get('out') ?? 'moderation-out';
const OFFLINE = args.get('offline') === 'true';
const FILES = readFileSync(args.get('files') ?? 'changed.txt', 'utf8')
  .split(/\r?\n/)
  .map((f) => f.trim())
  .filter(Boolean);

const MAINTAINER = ['OWNER', 'MEMBER', 'COLLABORATOR'].includes(ASSOCIATION);
const NEWCOMER = ['FIRST_TIME_CONTRIBUTOR', 'FIRST_TIMER', 'NONE'].includes(ASSOCIATION);
const MAX_OPEN_PRS = 3;

// ---------------------------------------------------------------- résultats

type Level = 'B' | 'C' | 'V' | 'I';
interface Finding {
  level: Level;
  check: string;
  message: string;
  file?: string;
}
const findings: Finding[] = [];
const labels = new Set<string>();
const scores: { id: string; lines: ScoreLine[] }[] = [];
const add = (level: Level, check: string, message: string, file?: string) => findings.push({ level, check, message, file });

// ---------------------------------------------------------------- utilitaires

const read = (p: string) => readFileSync(join(ROOT, p), 'utf8').replace(/\r\n/g, '\n');
const exists = (p: string) => existsSync(join(ROOT, p));

function frontMatter(text: string): { data: Record<string, any>; body: string } | null {
  const m = /^---\n([\s\S]*?)\n---\n?([\s\S]*)$/.exec(text);
  if (!m) return null;
  try {
    return { data: (parseYaml(m[1]) ?? {}) as Record<string, any>, body: m[2] };
  } catch {
    return null;
  }
}

function walk(dir: string): string[] {
  const abs = join(ROOT, dir);
  if (!existsSync(abs)) return [];
  return readdirSync(abs).flatMap((name) => {
    const p = `${dir}/${name}`;
    return statSync(join(ROOT, p)).isDirectory() ? walk(p) : [p];
  });
}

function yamlIds(file: string): string[] {
  if (!exists(file)) return [];
  const list = parseYaml(read(file));
  return Array.isArray(list) ? list.map((e: { id: string }) => String(e.id)) : [];
}

function lineOf(text: string, index: number) {
  return text.slice(0, index).split('\n').length;
}

function scan(file: string, text: string, patterns: Pattern[], check: string) {
  for (const p of patterns) {
    const m = p.regex.exec(text);
    if (m) add(p.level, check, `${p.message} : \`${m[0].slice(0, 60).replace(/`/g, "'")}\``, `${file}:${lineOf(text, m.index)}`);
  }
}

const words = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').match(/[a-z0-9]+/g) ?? [];
function shingles(s: string) {
  const w = words(s);
  const set = new Set<string>();
  for (let i = 0; i + 2 < w.length; i++) set.add(w.slice(i, i + 3).join(' '));
  return set;
}
function jaccard(a: Set<string>, b: Set<string>) {
  if (!a.size || !b.size) return 0;
  let inter = 0;
  for (const x of a) if (b.has(x)) inter++;
  return inter / (a.size + b.size - inter);
}
const sha256 = (p: string) => createHash('sha256').update(readFileSync(join(ROOT, p))).digest('hex');

// ---------------------------------------------------------------- classement des fichiers

type Kind = 'listing' | 'review' | 'referentiel' | 'maintenance';
interface Touched {
  kind: Kind;
  file: string;
  owner?: string;
  product?: string;
  reviewer?: string;
}

function classify(file: string): Touched {
  let m = /^listings\/([^/]+)\/([^/]+)\/reviews\/([^/]+)\.md$/.exec(file);
  if (m) return { kind: 'review', file, owner: m[1], product: m[2], reviewer: m[3] };
  m = /^listings\/([^/]+)\/([^/]+)\//.exec(file);
  if (m) return { kind: 'listing', file, owner: m[1], product: m[2] };
  if (/^data\/(agents|tags)\.yml$/.test(file)) return { kind: 'referentiel', file };
  return { kind: 'maintenance', file };
}

const touched = FILES.map(classify);
const kinds = new Set(touched.map((t) => t.kind));
const listingDirs = [...new Set(touched.filter((t) => t.kind === 'listing').map((t) => `${t.owner}/${t.product}`))];
const reviewFiles = touched.filter((t) => t.kind === 'review');

// Le label du produit (nouveau-produit ou mise-à-jour) est ajouté dans checkListing.
const KIND_LABEL: Partial<Record<Kind, string>> = { review: 'avis', referentiel: 'référentiel', maintenance: 'maintenance' };
for (const k of kinds) if (KIND_LABEL[k]) labels.add(KIND_LABEL[k]!);

// ---------------------------------------------------------------- 1. une PR = une contribution

const contributionKinds = [...kinds].filter((k) => k !== 'maintenance');
if (!MAINTAINER && (contributionKinds.length > 1 || listingDirs.length > 1)) {
  add('C', 'Une seule contribution', `La PR mélange plusieurs contributions (${[...kinds].join(', ')} ; ${listingDirs.length} produit(s)) : elle doit être découpée.`);
  labels.add('à-scinder');
}

// ---------------------------------------------------------------- 15. limite de PR ouvertes

if (!MAINTAINER && OPEN_PRS > MAX_OPEN_PRS) {
  add('B', 'Limite de PR ouvertes', `@${AUTHOR} a ${OPEN_PRS} PR ouvertes (maximum ${MAX_OPEN_PRS}).`);
  labels.add('limite-atteinte');
}

// ---------------------------------------------------------------- 10. niveau de confiance

if (NEWCOMER) {
  labels.add('nouveau-contributeur');
  add('I', 'Niveau de confiance', 'Première contribution : deux approbations de mainteneurs sont attendues.');
}

// ---------------------------------------------------------------- 6. propriété

for (const t of touched) {
  if (MAINTAINER) break;
  if (t.kind === 'listing' && t.owner!.toLowerCase() !== AUTHOR) {
    add('B', 'Propriété', `Modification du dossier d'un autre vendeur (@${t.owner}).`, t.file);
  }
  if (t.kind === 'review') {
    if (t.reviewer!.toLowerCase() !== AUTHOR) add('B', 'Propriété', `Un avis doit être déposé sous reviews/${AUTHOR}.md.`, t.file);
    if (t.owner!.toLowerCase() === AUTHOR) add('B', 'Propriété', 'Un vendeur ne peut pas évaluer son propre produit.', t.file);
  }
  if (t.kind === 'maintenance') add('B', 'Propriété', 'Fichier réservé aux mainteneurs.', t.file);
}

// ---------------------------------------------------------------- produits

const agentIds = new Set(yamlIds('data/agents.yml'));
const tagIds = new Set(yamlIds('data/tags.yml'));
const providers = yamlIds('data/payment-providers.yml');
const allListings = walk('listings').filter((p) => p.endsWith('/listing.md'));
const REQUIRED = ['name', 'title', 'type', 'targets', 'version', 'license', 'price', 'author', 'summary'];
const TYPES = ['skill', 'hook', 'command', 'agent', 'mcp', 'plugin'];

async function checkListing(dir: string) {
  const [owner, product] = dir.split('/');
  const base = `listings/${dir}`;
  const listingPath = `${base}/listing.md`;

  if (!exists(listingPath)) {
    if (walk(base).length === 0) {
      labels.add('mise-à-jour');
      add('I', 'Retrait', `Le produit ${dir} est retiré du catalogue.`);
    } else add('B', 'Format', 'Fichier listing.md manquant.', listingPath);
    return;
  }

  const fm = frontMatter(read(listingPath));
  if (!fm) return add('B', 'Format', 'En-tête YAML absent ou invalide.', listingPath);
  const d = fm.data;

  // 5. format (le build du site applique le schéma complet)
  for (const f of REQUIRED) if (d[f] === undefined || d[f] === '') add('B', 'Format', `Champ obligatoire manquant : \`${f}\`.`, listingPath);
  if (d.type && !TYPES.includes(d.type)) add('B', 'Format', `Type inconnu : \`${d.type}\`.`, listingPath);
  if (d.version && !/^\d+\.\d+\.\d+$/.test(String(d.version))) add('B', 'Format', `Version au format X.Y.Z attendue (reçu \`${d.version}\`).`, listingPath);
  if (d.name && d.name !== product) add('B', 'Format', `\`name\` (${d.name}) doit être égal au nom du dossier (${product}).`, listingPath);
  if (d.author && String(d.author) !== owner) add('B', 'Format', `\`author\` (${d.author}) doit être égal au dossier du vendeur (${owner}).`, listingPath);
  for (const t of d.targets ?? []) if (!agentIds.has(t)) add('B', 'Référentiels', `Agent \`${t}\` absent de data/agents.yml.`, listingPath);
  for (const t of d.tags ?? []) if (!tagIds.has(t)) add('B', 'Référentiels', `Tag \`${t}\` absent de data/tags.yml.`, listingPath);

  if (d.type) labels.add(d.type);

  // Nouveau produit ou mise à jour : on compare à l'état de main.
  const previous = BASE && existsSync(join(BASE, listingPath)) ? frontMatter(readFileSync(join(BASE, listingPath), 'utf8').replace(/\r\n/g, '\n')) : null;
  if (previous) {
    labels.add('mise-à-jour');
    const srcChanged = FILES.some((f) => f.startsWith(`${base}/src/`));
    if (srcChanged && String(previous.data.version) === String(d.version)) {
      add('C', 'Format', `Le code change mais la version reste ${d.version} : augmentez \`version\` et complétez le changelog.`, listingPath);
    }
  } else {
    labels.add('nouveau-produit');
  }

  // 8. lien d'achat
  if (Number(d.price) > 0) {
    labels.add('payant');
    if (!d.currency || !d.buy_url) add('B', 'Lien d\'achat', 'Produit payant : `currency` et `buy_url` sont obligatoires.', listingPath);
    if (d.buy_url) {
      let host = '';
      try {
        const u = new URL(String(d.buy_url));
        host = u.hostname;
        if (u.protocol !== 'https:') add('B', 'Lien d\'achat', '`buy_url` doit utiliser HTTPS.', listingPath);
      } catch {
        add('B', 'Lien d\'achat', '`buy_url` n\'est pas une URL valide.', listingPath);
      }
      if (host && !providers.some((p) => host === p || host.endsWith(`.${p}`))) {
        add('B', 'Lien d\'achat', `Domaine \`${host}\` absent des prestataires autorisés (data/payment-providers.yml).`, listingPath);
      }
      if (host && !OFFLINE && !owner.startsWith('_')) {
        try {
          const res = await fetch(String(d.buy_url), { method: 'GET', redirect: 'follow', signal: AbortSignal.timeout(10_000) });
          if (res.status >= 400) {
            add('V', 'Lien d\'achat', `Le lien d'achat répond ${res.status}.`, listingPath);
            labels.add('lien-cassé');
          }
        } catch {
          add('V', 'Lien d\'achat', 'Le lien d\'achat ne répond pas.', listingPath);
          labels.add('lien-cassé');
        }
      }
    }
  }

  // 2, 3, 4. audit statique de tous les fichiers du produit
  let networkInCode = false;
  for (const file of walk(base)) {
    const name = basename(file);
    if (BINARY_EXTENSIONS.test(name)) {
      add('B', 'Fichiers interdits', 'Fichier binaire ou archive.', file);
      continue;
    }
    if (/^\.env(\..+)?$/.test(name) && !/\.example$/.test(name)) add('B', 'Secrets', 'Fichier d\'environnement (.env).', file);
    if (statSync(join(ROOT, file)).size > 1_000_000) add('C', 'Fichiers interdits', 'Fichier de plus de 1 Mo.', file);
    if (IMAGE_EXTENSIONS.test(name) && !name.endsWith('.svg')) continue;

    const raw = readFileSync(join(ROOT, file));
    if (raw.includes(0)) {
      add('B', 'Fichiers interdits', 'Contenu binaire.', file);
      continue;
    }
    const text = raw.toString('utf8').replace(/\r\n/g, '\n');
    const isCode = CODE_EXTENSIONS.test(name);

    scan(file, text, SECRET_PATTERNS, 'Secrets');
    const hs = HARDCODED_SECRET.exec(text);
    if (hs && !PLACEHOLDER.test(hs[2])) add('B', 'Secrets', `Secret écrit en dur : \`${hs[1]}\`.`, `${file}:${lineOf(text, hs.index)}`);
    if (isCode && text.split('\n').some((l) => l.length > 1000)) add('B', 'Code dangereux', 'Code minifié ou illisible (ligne de plus de 1000 caractères).', file);
    if (file.startsWith(`${base}/src/`)) {
      scan(file, text, CODE_PATTERNS, 'Code dangereux');
      if (isCode && NETWORK_USE.test(text)) networkInCode = true;
    }
    scan(file, text, INJECTION_PATTERNS, 'Prompt injection');
  }

  // 7. permissions déclarées
  const perms = (sections(fm.body).get('permissions requises') ?? '').toLowerCase();
  if (!perms) add('C', 'Permissions', 'Section `## Permissions requises` absente.', listingPath);
  if (networkInCode && /aucun accès réseau|pas d'accès réseau|no network/.test(perms)) {
    add('B', 'Permissions', 'Le code accède au réseau alors que la fiche déclare « aucun accès réseau ».', listingPath);
  } else if (networkInCode && !/réseau|network|http/.test(perms)) {
    add('V', 'Permissions', 'Le code accède au réseau mais la fiche ne le déclare pas.', listingPath);
  }

  // 11. doublons et copies
  const others = allListings.filter((p) => !p.startsWith(`${base}/`));
  const myDesc = shingles(sections(fm.body).get('description') ?? '');
  const myHashes = new Map(
    walk(`${base}/src`)
      .filter((f) => statSync(join(ROOT, f)).size >= 200)
      .map((f) => [sha256(f), f]),
  );
  for (const other of others) {
    const otherDir = other.replace(/\/listing\.md$/, '');
    const ofm = frontMatter(read(other));
    if (!ofm) continue;
    if (ofm.data.name === d.name && otherDir.split('/')[1] !== owner) {
      add('V', 'Doublons', `Un produit du même nom existe déjà : ${otherDir}.`, listingPath);
      labels.add('doublon-possible');
    }
    const sim = jaccard(myDesc, shingles(sections(ofm.body).get('description') ?? ''));
    if (sim >= 0.6) {
      add('V', 'Doublons', `Description similaire à ${otherDir} (${Math.round(sim * 100)} %).`, listingPath);
      labels.add('doublon-possible');
    }
    for (const f of walk(`${otherDir}/src`)) {
      const copy = myHashes.get(sha256(f));
      if (copy && otherDir.split('/')[1] !== owner) {
        add('B', 'Doublons', `Fichier identique à ${f}.`, copy);
        labels.add('doublon-possible');
      }
    }
  }

  // 12. score de qualité
  const reviewCount = walk(`${base}/reviews`).length;
  const lines = qualityScore({
    summary: String(d.summary ?? ''),
    version: String(d.version ?? ''),
    license: String(d.license ?? ''),
    tags: d.tags ?? [],
    repository: d.repository,
    body: fm.body,
    hasPreview: exists(`${base}/preview.png`),
    reviewCount,
  });
  scores.push({ id: dir, lines });
  if (total(lines) < QUALITY_THRESHOLD) {
    add('C', 'Qualité', `Score de qualité ${total(lines)}/100, minimum ${QUALITY_THRESHOLD}.`, listingPath);
    labels.add('qualité-insuffisante');
  }
}

// ---------------------------------------------------------------- 14. avis

async function checkReview(t: Touched) {
  if (!exists(t.file)) return add('I', 'Avis', 'Avis supprimé.', t.file);
  const fm = frontMatter(read(t.file));
  if (!fm) return add('B', 'Format', 'En-tête YAML absent ou invalide.', t.file);
  const d = fm.data;
  if (String(d.author ?? '') !== t.reviewer) add('B', 'Format', '`author` doit être égal au nom du fichier.', t.file);
  if (!Number.isInteger(d.rating) || d.rating < 1 || d.rating > 5) add('B', 'Format', '`rating` doit être un entier de 1 à 5.', t.file);
  if (d.agent && !agentIds.has(d.agent)) add('B', 'Référentiels', `Agent \`${d.agent}\` absent de data/agents.yml.`, t.file);

  const listing = `listings/${t.owner}/${t.product}/listing.md`;
  if (!exists(listing)) add('B', 'Avis', 'Le produit évalué n\'existe pas.', t.file);
  else {
    const lfm = frontMatter(read(listing));
    const changelog = lfm ? sections(lfm.body).get('changelog') ?? '' : '';
    if (d.version_tested && !changelog.includes(String(d.version_tested))) {
      add('C', 'Avis', `La version testée ${d.version_tested} n'apparaît pas dans le changelog du produit.`, t.file);
    }
  }

  const body = fm.body.trim();
  if (body.length < 50) add('C', 'Avis', `Avis trop court (${body.length} caractères, minimum 50).`, t.file);
  if (REVIEW_BANNED.test(body)) add('B', 'Avis', 'Propos injurieux.', t.file);
  if (/https?:\/\//.test(body)) add('V', 'Avis', 'L\'avis contient un lien.', t.file);
  scan(t.file, body, INJECTION_PATTERNS, 'Prompt injection');

  if (!OFFLINE && AUTHOR) {
    try {
      const headers: Record<string, string> = { 'User-Agent': 'agentbazaar-moderation' };
      if (process.env.GH_TOKEN) headers.Authorization = `Bearer ${process.env.GH_TOKEN}`;
      const res = await fetch(`https://api.github.com/users/${encodeURIComponent(AUTHOR)}`, { headers, signal: AbortSignal.timeout(10_000) });
      if (res.ok) {
        const user = (await res.json()) as { created_at: string };
        const days = (Date.now() - Date.parse(user.created_at)) / 86_400_000;
        if (days < 7) add('V', 'Avis', `Compte GitHub créé il y a ${Math.floor(days)} jour(s).`, t.file);
      }
    } catch {
      add('I', 'Avis', 'Âge du compte non vérifié (API GitHub injoignable).');
    }
  }
}

// ---------------------------------------------------------------- référentiels

function checkReferential(file: string) {
  if (!exists(file)) return add('B', 'Référentiels', 'Fichier de référentiel supprimé.', file);
  let list: unknown;
  try {
    list = parseYaml(read(file));
  } catch {
    return add('B', 'Format', 'YAML invalide.', file);
  }
  if (!Array.isArray(list)) return add('B', 'Format', 'Le référentiel doit être une liste.', file);
  const ids = list.map((e: { id?: string }) => String(e?.id ?? ''));
  const seen = new Set<string>();
  for (const id of ids) {
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id)) add('C', 'Référentiels', `Identifiant \`${id}\` : kebab-case attendu.`, file);
    if (seen.has(id)) add('B', 'Référentiels', `Identifiant \`${id}\` en double.`, file);
    seen.add(id);
  }
  const sorted = [...ids].sort();
  if (ids.join() !== sorted.join()) add('C', 'Référentiels', 'Les entrées doivent être triées par ordre alphabétique.', file);
}

// ---------------------------------------------------------------- 2. résultats de gitleaks

// Rapport JSON de `gitleaks dir` lancé sur la copie de la PR (optionnel).
const gitleaksReport = args.get('gitleaks');
if (gitleaksReport && existsSync(gitleaksReport)) {
  const leaks = JSON.parse(readFileSync(gitleaksReport, 'utf8') || '[]') as { File: string; StartLine: number; RuleID: string }[];
  for (const leak of leaks) {
    const file = leak.File.replace(/\\/g, '/').replace(/^.*?(listings\/)/, '$1');
    if (FILES.includes(file)) add('B', 'Secrets', `gitleaks : secret détecté (règle \`${leak.RuleID}\`).`, `${file}:${leak.StartLine}`);
  }
}

// ---------------------------------------------------------------- exécution

for (const dir of listingDirs) await checkListing(dir);
for (const t of reviewFiles) await checkReview(t);
for (const t of touched.filter((x) => x.kind === 'referentiel')) checkReferential(t.file);

const count = (l: Level) => findings.filter((f) => f.level === l).length;
const security = findings.filter((f) => ['Secrets', 'Code dangereux', 'Prompt injection', 'Fichiers interdits', 'Permissions'].includes(f.check));
if (listingDirs.length || reviewFiles.length) {
  if (security.some((f) => f.level === 'B')) labels.add('alerte-sécurité');
  else if (security.some((f) => f.level === 'V')) labels.add('relecture-sécurité');
  else labels.add('sécurité-ok');
}
if (count('C') && !labels.has('à-scinder')) labels.add('corrections-demandées');

const decision = count('B') ? 'bloquant' : count('C') ? 'corrections' : count('V') ? 'à-vérifier' : 'ok';

// ---------------------------------------------------------------- rapport

const ICON: Record<Level, string> = { B: '❌ Bloquant', C: '🛠️ À corriger', V: '⚠️ À vérifier', I: 'ℹ️ Info' };
const CHECKS = ['Une seule contribution', 'Limite de PR ouvertes', 'Propriété', 'Format', 'Référentiels', 'Secrets', 'Fichiers interdits', 'Code dangereux', 'Prompt injection', 'Permissions', 'Lien d\'achat', 'Doublons', 'Qualité', 'Avis'];
const status = (check: string) => {
  const fs = findings.filter((f) => f.check === check);
  if (fs.some((f) => f.level === 'B')) return '❌';
  if (fs.some((f) => f.level === 'C')) return '🛠️';
  if (fs.some((f) => f.level === 'V')) return '⚠️';
  return '✅';
};
const headline = {
  ok: '✅ **Tous les contrôles automatiques sont au vert.** La PR peut être relue par un mainteneur.',
  'à-vérifier': '⚠️ **Aucun blocage, mais des points demandent l\'attention d\'un mainteneur.**',
  corrections: '🛠️ **Des corrections sont nécessaires** avant la relecture : poussez de nouveaux commits sur la même branche, ce rapport se mettra à jour.',
  bloquant: '❌ **La PR ne peut pas être fusionnée en l\'état.**',
}[decision];

const md: string[] = [
  '<!-- agentbazaar-moderation -->',
  '## 🛡️ Pré-modération automatique',
  '',
  headline,
  '',
  `Auteur : @${AUTHOR} (${MAINTAINER ? 'mainteneur' : NEWCOMER ? 'nouveau contributeur' : 'contributeur'}) · fichiers modifiés : ${FILES.length}`,
  '',
  '| Contrôle | Résultat |',
  '|---|---|',
  ...CHECKS.map((c) => `| ${c} | ${status(c)} |`),
  '',
];
const detail = [...findings];
if (detail.length) {
  md.push('### Détail', '', '| Niveau | Contrôle | Fichier | Constat |', '|---|---|---|---|');
  for (const f of detail.sort((a, b) => 'BCVI'.indexOf(a.level) - 'BCVI'.indexOf(b.level))) {
    md.push(`| ${ICON[f.level]} | ${f.check} | ${f.file ? `\`${f.file}\`` : '—'} | ${f.message.replace(/\|/g, '\\|')} |`);
  }
  md.push('');
}
for (const s of scores) {
  md.push(`### Score de qualité de \`${s.id}\` : ${total(s.lines)}/100`, '', '| Critère | Points |', '|---|---|');
  for (const l of s.lines) md.push(`| ${l.points ? '✓' : '○'} ${l.label} | ${l.points}/${l.max} |`);
  md.push('');
}
md.push(
  `**Labels** : ${[...labels].map((l) => `\`${l}\``).join(' ') || '—'}`,
  '',
  '<sub>Analyse statique : le code de la PR n\'a pas été exécuté. Ce rapport aide la relecture humaine et ne la remplace pas. Règles : section Modération du README et skill `moderate-contribution`.</sub>',
);

mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, 'report.md'), md.join('\n') + '\n');
writeFileSync(join(OUT, 'labels.txt'), [...labels].join('\n') + '\n');
writeFileSync(join(OUT, 'decision.txt'), decision + '\n');
console.log(md.join('\n'));
console.log(`\nDécision : ${decision} (B=${count('B')} C=${count('C')} V=${count('V')})`);
process.exit(count('B') || count('C') ? 1 : 0);
