import { describe, expect, it } from 'vitest';
import { menu, passports, type Passport } from '../data/mock';
import { canAddDish, rankDishes } from './ranking';

const mira = passports[1];
const newDiner: Passport = { ...mira, cuisines: [], tags: [], spice: 'medium', diet: 'non-veg', allergies: [] };

describe('rankDishes', () => {
  it('filters allergens when ingredients are confirmed', () => {
    const p = { ...passports[0], allergies: ['dairy'] };
    expect(rankDishes(p, menu).every((x) => !x.dish.allergens.includes('dairy'))).toBe(true);
  });

  it('filters dishes outside the diet', () => {
    const p = { ...passports[0], diet: 'vegan' as const };
    expect(rankDishes(p, menu).every((x) => x.dish.diets.includes('vegan'))).toBe(true);
  });

  it('changes ordering when tuned', () => {
    const mild = rankDishes(passports[0], menu, ['mild']).map((x) => x.dish.id);
    const hot = rankDishes(passports[0], menu, ['very spicy']).map((x) => x.dish.id);
    expect(mild).not.toEqual(hot);
  });

  it('always excludes listed allergens when ingredients are unconfirmed', () => {
    const p = { ...mira, allergies: ['dairy', 'tree nut'] };
    const picks = rankDishes(p, menu, ['creamy'], false);
    expect(picks.every((x) => !x.dish.allergens.some((a) => p.allergies.includes(a)))).toBe(true);
  });

  it('blocks adding a dish with a listed allergen even when ingredients are unconfirmed', () => {
    const p = { ...mira, allergies: ['dairy'] };
    expect(
      canAddDish(
        p,
        menu.find((x) => x.id === 'd15')!,
      ),
    ).toBe(false);
  });
});

describe('pick reasons', () => {
  const cases: [string, Passport, Parameters<typeof rankDishes>[2]][] = [
    ['Mira', mira, []],
    ['Mira tuned creamy', mira, ['creamy']],
    ['a new medium-spice diner', newDiner, []],
    ['Aarav', passports[0], []],
  ];

  it.each(cases)('never repeats a reason for %s', (_, p, tune) => {
    const reasons = rankDishes(p, menu, tune).map((x) => x.reason);
    expect(new Set(reasons).size).toBe(reasons.length);
  });

  it.each(cases)('does not repeat the dish name for %s', (_, p, tune) => {
    for (const pick of rankDishes(p, menu, tune)) {
      expect(pick.reason).not.toContain(pick.dish.name);
      expect(pick.reason).not.toContain(' · ');
    }
  });

  it('combines two signals when they both apply', () => {
    const dal = rankDishes(mira, menu).find((x) => x.dish.id === 'd4')!;
    expect(dal.reason).toMatch(/^Mild and vegetarian — /);
  });

  it('names the tune chip the diner chose', () => {
    const stew = rankDishes(mira, menu, ['creamy']).find((x) => x.dish.id === 'd17')!;
    expect(stew.reason.toLowerCase()).toContain('creamy');
  });
});

describe('menu data', () => {
  const notJain = ['onion', 'garlic', 'potato', 'carrot', 'carrots', 'beetroot', 'radish', 'ginger'];
  it('has no root vegetables, onion or garlic in Jain dishes', () => {
    for (const d of menu.filter((x) => x.diets.includes('jain'))) {
      expect(d.ingredients.filter((i) => notJain.includes(i))).toEqual([]);
    }
  });

  it('gives dishes different cooking times', () => {
    expect(new Set(menu.map((d) => d.eta)).size).toBeGreaterThan(3);
  });
});
