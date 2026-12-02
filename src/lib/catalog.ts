// Assemble le catalogue à partir des collections de contenu.
// En plus des schémas de src/content.config.ts, on vérifie ici les règles qui
// croisent plusieurs fichiers (propriété, référentiels, avis). Toute violation
// fait échouer le build : une contribution invalide ne peut pas être publiée.
import { getCollection, type CollectionEntry } from 'astro:content';
import { REPO_BRANCH, REPO_URL } from '../config';
import { qualityScore, total, type ScoreLine } from './quality.ts';

export type Listing = CollectionEntry<'listings'>;
export type Review = CollectionEntry<'reviews'>;
export type { ScoreLine };

export interface CatalogItem {
  entry: Listing;
  id: string; // "<auteur>/<produit>"
  isExample: boolean;
  reviews: Review[];
  rating: number | null; // moyenne des avis, arrondie à 0,1
  score: number;
  scoreLines: ScoreLine[];
  previewUrl: string | null;
  sourceUrl: string; // dossier src/ sur GitHub
}

// Aperçus : les fichiers preview.png sont importés pour être copiés dans le site.
const previews = import.meta.glob<string>('/listings/*/*/preview.png', {
  eager: true,
  import: 'default',
  query: '?url',
});

let cache: Promise<CatalogItem[]> | undefined;

export function getCatalog(): Promise<CatalogItem[]> {
  cache ??= buildCatalog();
  return cache;
}

async function buildCatalog(): Promise<CatalogItem[]> {
  const [listings, reviews, agents, tags] = await Promise.all([
    getCollection('listings'),
    getCollection('reviews'),
    getCollection('agents'),
    getCollection('tags'),
  ]);
  const agentIds = new Set(agents.map((a) => a.id));
  const tagIds = new Set(tags.map((t) => t.id));
  const errors: string[] = [];

  const items: CatalogItem[] = [];
  for (const entry of listings) {
    const d = entry.data;
    const [folderAuthor, folderName] = entry.id.split('/');
    const where = `listings/${entry.id}/listing.md`;

    if (d.author !== folderAuthor) errors.push(`${where} : author "${d.author}" ≠ dossier "${folderAuthor}"`);
    if (d.name !== folderName) errors.push(`${where} : name "${d.name}" ≠ dossier "${folderName}"`);
    for (const t of d.targets) if (!agentIds.has(t)) errors.push(`${where} : agent "${t}" absent de data/agents.yml`);
    for (const t of d.tags) if (!tagIds.has(t)) errors.push(`${where} : tag "${t}" absent de data/tags.yml`);

    const own = reviews.filter((r) => r.id.startsWith(`${entry.id}/reviews/`));
    for (const r of own) {
      const file = r.id.split('/').pop();
      const rWhere = `listings/${r.id}.md`;
      if (r.data.author !== file) errors.push(`${rWhere} : author "${r.data.author}" ≠ nom du fichier`);
      if (r.data.author === d.author) errors.push(`${rWhere} : un vendeur ne peut pas noter son propre produit`);
      if (!agentIds.has(r.data.agent)) errors.push(`${rWhere} : agent "${r.data.agent}" absent de data/agents.yml`);
    }

    if (d.status === 'quarantine') continue; // retiré du site, dossier conservé

    const previewUrl = previews[`/listings/${entry.id}/preview.png`] ?? null;
    const scoreLines = qualityScore({
      ...d,
      body: entry.body ?? '',
      hasPreview: previewUrl !== null,
      reviewCount: own.length,
    });
    const rating = own.length
      ? Math.round((own.reduce((sum, r) => sum + r.data.rating, 0) / own.length) * 10) / 10
      : null;

    items.push({
      entry,
      id: entry.id,
      isExample: folderAuthor.startsWith('_'),
      reviews: own.sort((a, b) => b.data.date.getTime() - a.data.date.getTime()),
      rating,
      score: total(scoreLines),
      scoreLines,
      previewUrl,
      sourceUrl: `${REPO_URL}/tree/${REPO_BRANCH}/listings/${entry.id}/src`,
    });
  }

  if (errors.length) {
    throw new Error(`Contributions invalides :\n- ${errors.join('\n- ')}`);
  }
  return items.sort((a, b) => b.score - a.score || a.entry.data.title.localeCompare(b.entry.data.title));
}

export async function getAgents() {
  return getCollection('agents');
}

export async function getTags() {
  return getCollection('tags');
}

export function formatPrice(price: number, currency?: string): string {
  if (price === 0) return 'Gratuit';
  return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: currency ?? 'EUR' }).format(price);
}
