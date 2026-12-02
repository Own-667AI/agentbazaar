// Score de qualité d'une fiche produit (sur 100).
// Grille : skills/moderate-contribution/references/quality-score.md
// Module sans dépendance : utilisé par le site (src/lib/catalog.ts)
// et par le script de modération des PR (scripts/moderation/check-pr.ts).

export interface ScoreLine {
  label: string;
  points: number;
  max: number;
}

export interface QualityInput {
  summary: string;
  version: string;
  license: string;
  tags: string[];
  repository?: string;
  body: string; // contenu Markdown après l'en-tête YAML
  hasPreview: boolean;
  reviewCount: number;
}

export const QUALITY_THRESHOLD = 50;

export function sections(body: string): Map<string, string> {
  const map = new Map<string, string>();
  for (const part of body.split(/^## /m).slice(1)) {
    const [title, ...rest] = part.split('\n');
    map.set(title.trim().toLowerCase(), rest.join('\n').trim());
  }
  return map;
}

export function qualityScore(q: QualityInput): ScoreLine[] {
  const s = sections(q.body);
  const description = s.get('description') ?? '';
  const installation = s.get('installation') ?? '';
  const changelog = s.get('changelog') ?? '';
  return [
    { label: 'Résumé', max: 5, points: q.summary && q.summary.length <= 160 ? 5 : 0 },
    { label: 'Description (300 caractères min.)', max: 15, points: description.length >= 300 ? 15 : 0 },
    { label: 'Installation en étapes numérotées', max: 15, points: /^\s*\d+\./m.test(installation) ? 15 : 0 },
    { label: 'Permissions requises', max: 15, points: s.has('permissions requises') ? 15 : 0 },
    { label: 'Changelog de la version actuelle', max: 10, points: changelog.includes(q.version) ? 10 : 0 },
    { label: 'Aperçu (preview.png)', max: 10, points: q.hasPreview ? 10 : 0 },
    { label: 'Dépôt source', max: 10, points: q.repository ? 10 : 0 },
    { label: 'Licence', max: 5, points: /^[A-Za-z0-9.+-]+$/.test(q.license) ? 5 : 0 },
    { label: 'Tags', max: 5, points: q.tags.length > 0 ? 5 : 0 },
    { label: 'Au moins un avis', max: 10, points: q.reviewCount > 0 ? 10 : 0 },
  ];
}

export const total = (lines: ScoreLine[]) => lines.reduce((sum, l) => sum + l.points, 0);
