import type { Diet, Dish, Passport } from '../data/mock';

export type Tune = 'mild' | 'medium' | 'very spicy' | 'tangy' | 'creamy' | 'light' | 'budget';
export const SPICE_TUNES: Tune[] = ['mild', 'medium', 'very spicy'];

const dietWords: Record<Diet, string> = {
  veg: 'vegetarian',
  eggetarian: 'eggetarian',
  'non-veg': '',
  vegan: 'vegan',
  jain: 'Jain',
};
const traitWords: Record<string, string> = {
  creamy: 'creamy',
  tangy: 'tangy',
  light: 'light',
  budget: 'good-value',
  mild: 'mild',
  medium: 'medium-spiced',
  'very spicy': 'fiery',
};

export function allergyClashes(passport: Passport, dish: Dish) {
  return dish.allergens.filter((a) => passport.allergies.includes(a));
}

export function canAddDish(passport: Passport, dish: Dish) {
  return passport.diet !== '' && dish.diets.includes(passport.diet) && allergyClashes(passport, dish).length === 0;
}

function tuneMatches(dish: Dish, t: Tune) {
  if (SPICE_TUNES.includes(t)) return dish.spice === t;
  if (t === 'budget') return dish.price <= 350;
  return dish.traits.includes(t);
}

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

// Reason candidates, richest first: the diner's signals on the left, the dish's character on the right.
function reasonCandidates(passport: Passport, dish: Dish, tune: Tune[]) {
  const signals: string[] = [];
  for (const t of tune) if (tuneMatches(dish, t)) signals.push(traitWords[t] ?? t);
  if (passport.spice && dish.spice === passport.spice) signals.push(traitWords[passport.spice]);
  if (passport.diet && dietWords[passport.diet]) signals.push(dietWords[passport.diet]);
  const unique = [...new Set(signals)];
  const leads = unique.length
    ? [unique.slice(0, 2).join(' and '), ...unique.slice(0, 3)].map(cap)
    : [passport.cuisines.includes(dish.cuisine) ? `Your kind of ${dish.cuisine}` : 'A good fit for tonight'];
  const used = new Set(unique);
  const descs = [
    ...dish.traits
      .filter((t) => !used.has(traitWords[t] ?? t))
      .map((t) => `a ${traitWords[t] ?? t} ${dish.cuisine} dish`),
    `${dish.cuisine}, made with ${dish.ingredients[0]}`,
    `${dish.cuisine}, made with ${dish.ingredients.slice(0, 2).join(' and ')}`,
    `${dish.cuisine}, made with ${dish.ingredients.join(', ')}`,
  ];
  return [...new Set(leads)].flatMap((lead) => descs.map((d) => `${lead} — ${d}`));
}

export function rankDishes(passport: Passport, menu: Dish[], tune: Tune[] = [], _ingredientsConfirmed = true) {
  // Listed allergens and diet clashes are hard filters, whether or not ingredients are confirmed.
  const spiceScore = (s: string) => ({ mild: 0, medium: 1, 'very spicy': 2 })[s as 'mild'] ?? 1;
  const ranked = menu
    .filter((d) => canAddDish(passport, d))
    .map((dish, index) => {
      let score = 10;
      if (passport.spice) score -= Math.abs(spiceScore(dish.spice) - spiceScore(passport.spice)) * 3;
      if (passport.cuisines.includes(dish.cuisine)) score += 4;
      for (const t of tune) if (tuneMatches(dish, t)) score += 8;
      return { dish, score, index };
    })
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .slice(0, 5);
  const taken = new Set<string>();
  return ranked.map((pick) => {
    const options = reasonCandidates(passport, pick.dish, tune);
    const reason = options.find((r) => !taken.has(r)) ?? options[options.length - 1];
    taken.add(reason);
    return { ...pick, reason };
  });
}
