import { describe, expect, it } from 'vitest';
import { menu, passports } from '../data/mock';
import { fresh, restorePassport, sendOrder, shouldTrackQr, startPassport, tableBlocked, type State } from './session';

const dal = menu.find((d) => d.id === 'd4')!;
const paneer = menu.find((d) => d.id === 'd15')!;

function withCart(): State {
  const s = fresh(true);
  const g = { ...s.guests[0], spice: 'mild' as const, diet: 'veg' as const, allergies: ['peanut'] };
  return { ...s, guests: [g], cart: [{ dish: dal, guestId: g.id, spice: 'mild' }] };
}

describe('table session', () => {
  it('moves the cart into the sent order and empties the cart', () => {
    const sent = sendOrder(withCart(), 1000);
    expect(sent.cart).toEqual([]);
    expect(sent.sentOrder?.items.map((i) => i.dish.id)).toEqual(['d4']);
    expect(sent.sentOrder?.at).toBe(1000);
  });

  it('adds a second send to the same sent order instead of replacing it', () => {
    const once = sendOrder(withCart(), 1000);
    const again = sendOrder({ ...once, cart: [{ dish: dal, guestId: once.guests[0].id, spice: 'mild' }] }, 2000);
    expect(again.sentOrder?.items).toHaveLength(2);
    expect(again.sentOrder?.at).toBe(1000);
  });

  it('starts a new passport with nothing selected and no old order', () => {
    const next = startPassport(sendOrder(withCart(), 1000));
    expect(next.cart).toEqual([]);
    expect(next.sentOrder).toBeUndefined();
    expect(next.guests).toHaveLength(1);
    expect(next.guests[0]).toMatchObject({ spice: '', diet: '', allergies: [] });
  });

  it('keeps the ingredients-confirmed setting when starting again', () => {
    expect(startPassport(fresh(false)).ingredientsConfirmed).toBe(false);
  });

  it('restores a saved passport into a clean table', () => {
    const next = restorePassport(withCart(), passports[1]);
    expect(next.guests).toEqual([passports[1]]);
    expect(next.active).toBe(passports[1].id);
    expect(next.cart).toEqual([]);
  });
});

describe('tableBlocked', () => {
  it('blocks an empty table', () => {
    expect(tableBlocked(fresh(true))).toBe(true);
  });

  it('allows a table where every dish fits its guest', () => {
    expect(tableBlocked(withCart())).toBe(false);
  });

  it("blocks when any guest's dish lists their allergen", () => {
    const s = withCart();
    const mira = passports[1];
    const blocked: State = {
      ...s,
      guests: [...s.guests, mira],
      cart: [...s.cart, { dish: paneer, guestId: mira.id, spice: 'mild' }],
    };
    expect(tableBlocked(blocked)).toBe(true);
  });

  it('blocks a dish whose guest is no longer at the table', () => {
    const s = withCart();
    expect(tableBlocked({ ...s, cart: [{ dish: dal, guestId: 'gone', spice: 'mild' }] })).toBe(true);
  });
});

describe('shouldTrackQr', () => {
  it('tracks a valid table link', () => {
    expect(shouldTrackQr('/t/demo/12', { restaurantId: 'demo', tableId: '12' })).toBe(true);
  });

  it('ignores the screen index, screen links and unknown pages', () => {
    expect(shouldTrackQr('/screens', {})).toBe(false);
    expect(shouldTrackQr('/screen/1.1', {})).toBe(false);
    expect(shouldTrackQr('/nope', {})).toBe(false);
  });

  it('ignores an unknown table', () => {
    expect(shouldTrackQr('/t/invalid/12', { restaurantId: 'invalid', tableId: '12' })).toBe(false);
  });
});
