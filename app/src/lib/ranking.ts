import type { Dish, Passport } from '../data/mock';
export type Tune = 'mild'|'medium'|'very spicy'|'tangy'|'creamy'|'light'|'budget';
export function allergyClashes(passport: Passport, dish: Dish) { return dish.allergens.filter(a => passport.allergies.includes(a)); }
export function canAddDish(passport: Passport, dish: Dish) { return passport.diet !== '' && dish.diets.includes(passport.diet) && allergyClashes(passport, dish).length === 0; }
export function rankDishes(passport: Passport, menu: Dish[], tune: Tune[] = [], ingredientsConfirmed = true) {
 const spiceScore = (s: string) => (({mild:0, medium:1, 'very spicy':2} as Record<string, number>)[s] ?? 1);
 return menu.filter(d => canAddDish(passport,d)).map((dish, index) => {
   let score = 10 - Math.abs(spiceScore(dish.spice)-spiceScore(passport.spice))*3;
   if (passport.cuisines.includes(dish.cuisine)) score += 4;
   for (const t of tune) score += (['mild','medium','very spicy'].includes(t) ? dish.spice === t : t === 'budget' ? dish.price <= 350 : dish.traits.includes(t)) ? 8 : 0;
   const matched = tune.find(t => ['mild','medium','very spicy'].includes(t) ? dish.spice === t : t === 'budget' ? dish.price <= 350 : dish.traits.includes(t));
   const reason = matched ? `Because you chose ${matched}` : dish.spice === passport.spice ? `Because you like it ${passport.spice}` : passport.cuisines.includes(dish.cuisine) ? `Because you enjoy ${dish.cuisine} flavours` : `Because you prefer ${passport.diet} dishes`;
   return {dish, reason: `${reason} · ${dish.name}, ${dish.spice} ${dish.cuisine}`, score, index};
 }).sort((a,b) => b.score-a.score || a.index-b.index).slice(0,5);
}
