import type { Diet, Passport } from '../data/mock';

export const DIET_LABELS: Record<Diet, string> = {
  veg: 'Vegetarian',
  eggetarian: 'Eggetarian',
  'non-veg': 'Non-vegetarian',
  vegan: 'Vegan',
  jain: 'Jain',
};

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export const spiceTag = (p: Passport) =>
  !p.spice ? '' : p.spice === 'very spicy' ? 'Very spicy' : `${cap(p.spice)} spice`;

/** Diet and allergy tags are rules: they always filter dishes and can't be removed as tags. */
export const ruleTags = (p: Passport) => [
  ...(p.diet ? [DIET_LABELS[p.diet]] : []),
  ...p.allergies.map((a) => `No ${a}`),
];

/** Rebuild the answer-based tags after an answer changes, keeping any other taste tags. */
export function withAnswerTags(prev: Passport, next: Passport): string[] {
  const oldDerived = new Set([spiceTag(prev), ...ruleTags(prev)]);
  const kept = next.tags.filter((t) => !oldDerived.has(t));
  return [...new Set([spiceTag(next), ...ruleTags(next), ...kept].filter(Boolean))];
}
