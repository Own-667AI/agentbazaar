// Collections de contenu : c'est ici que le site lit les contributions du dépôt.
// Les schémas reprennent les règles du README (section « Structure d'une fiche produit »)
// et font échouer le build si une contribution ne les respecte pas.
import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

const kebab = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const semver = /^\d+\.\d+\.\d+$/;

// Le pseudo GitHub et le nom du produit sont lus dans le chemin du fichier :
// listings/<auteur>/<produit>/listing.md  ->  id = "<auteur>/<produit>"
const listingId = ({ entry }: { entry: string }) => entry.replace(/\/listing\.md$/, '');
const reviewId = ({ entry }: { entry: string }) => entry.replace(/\.md$/, '');

export const LISTING_TYPES = ['skill', 'hook', 'command', 'agent', 'mcp', 'plugin'] as const;

const listings = defineCollection({
  loader: glob({ base: './listings', pattern: '*/*/listing.md', generateId: listingId }),
  schema: z
    .object({
      name: z.string().regex(kebab, 'name doit être en kebab-case'),
      title: z.string().min(1).max(60),
      type: z.enum(LISTING_TYPES),
      targets: z.array(z.string()).min(1, 'au moins un agent compatible'),
      version: z.string().regex(semver, 'version au format X.Y.Z'),
      license: z.string().min(1),
      price: z.number().min(0),
      author: z.string().min(1),
      summary: z.string().min(1).max(160),
      currency: z.string().length(3).optional(),
      buy_url: z.url({ protocol: /^https$/, error: 'buy_url doit être une URL HTTPS' }).optional(),
      tags: z.array(z.string()).default([]),
      repository: z.url().optional(),
      preview: z.string().optional(),
      status: z.literal('quarantine').optional(),
    })
    .refine((d) => d.price === 0 || (d.currency && d.buy_url), {
      message: 'un produit payant doit renseigner currency et buy_url',
    }),
});

const reviews = defineCollection({
  loader: glob({ base: './listings', pattern: '*/*/reviews/*.md', generateId: reviewId }),
  schema: z.object({
    author: z.string().min(1),
    rating: z.number().int().min(1).max(5),
    version_tested: z.string().regex(semver),
    agent: z.string(),
    date: z.coerce.date(),
  }),
});

const agents = defineCollection({
  loader: file('data/agents.yml'),
  schema: z.object({
    id: z.string().regex(kebab),
    label: z.string(),
    description: z.string(),
    url: z.url(),
  }),
});

const tags = defineCollection({
  loader: file('data/tags.yml'),
  schema: z.object({
    id: z.string().regex(kebab),
    label: z.string(),
    description: z.string(),
  }),
});

export const collections = { listings, reviews, agents, tags };
