import { describe, expect, it } from 'vitest';
import { menu, passports } from '../data/mock';
import { canAddDish, rankDishes } from './ranking';
describe('rankDishes', () => {
 it('filters allergens when ingredients are confirmed', () => { const p = {...passports[0], allergies:['dairy']}; expect(rankDishes(p,menu).every(x => !x.dish.allergens.includes('dairy'))).toBe(true); });
 it('filters dishes outside the diet', () => { const p = {...passports[0], diet:'vegan' as const}; expect(rankDishes(p,menu).every(x => x.dish.diets.includes('vegan'))).toBe(true); });
 it('changes ordering when tuned', () => { expect(rankDishes(passports[0],menu,['mild']).map(x=>x.dish.id)).not.toEqual(rankDishes(passports[0],menu,['very spicy']).map(x=>x.dish.id)); });
 it('gives each pick a distinct reason', () => { const picks=rankDishes(passports[0],menu); expect(picks.every(x=>x.reason.startsWith('Because you'))).toBe(true); expect(new Set(picks.map(x=>x.reason)).size).toBe(picks.length); });
 it('always excludes listed allergens when ingredients are unconfirmed', () => { const p={...passports[1], allergies:['dairy','tree nut']}; expect(rankDishes(p, menu, ['creamy'], false).every(x=>!x.dish.allergens.some(a=>p.allergies.includes(a)))).toBe(true); });
 it('blocks adding a dish with a listed allergen even when ingredients are unconfirmed', () => { const p={...passports[1], allergies:['dairy']}; const dish=menu.find(x=>x.id==='d15')!; expect(canAddDish(p,dish)).toBe(false); });
});
