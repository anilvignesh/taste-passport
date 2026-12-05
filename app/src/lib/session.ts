import { newPassport, restaurant, type Dish, type Passport, type Spice } from '../data/mock';
import { canAddDish, type Tune } from './ranking';

export type CartItem = { dish: Dish; guestId: string; spice: Spice; recommended?: boolean };
export type SentOrder = { items: CartItem[]; at: number };
export type State = {
  guests: Passport[];
  active: string;
  cart: CartItem[];
  sentOrder?: SentOrder;
  tune: Tune[];
  linked: string[];
  phone: string;
  saved: boolean;
  rated: Record<string, string>;
  ingredientsConfirmed: boolean;
};

const STORAGE_KEY = 'taste-passport-session';

export function fresh(ingredientsConfirmed = restaurant.ingredientsConfirmed): State {
  const p = newPassport();
  return {
    guests: [p],
    active: p.id,
    cart: [],
    tune: [],
    linked: [],
    phone: '',
    saved: false,
    rated: {},
    ingredientsConfirmed,
  };
}

export function load(): State {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? { ...fresh(), ...JSON.parse(saved) } : fresh();
  } catch {
    return fresh();
  }
}

export function save(state: State) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage can be full or blocked; the session still works in memory.
  }
}

/** "Start my passport": a new diner at this table, with nothing carried over. */
export function startPassport(state: State): State {
  return fresh(state.ingredientsConfirmed);
}

/** "I already have a passport": bring back saved answers, but never an old cart or order. */
export function restorePassport(state: State, passport: Passport): State {
  return { ...fresh(state.ingredientsConfirmed), guests: [passport], active: passport.id, saved: true };
}

/** "Send to kitchen": the cart becomes part of the sent order, and the cart empties. */
export function sendOrder(state: State, now: number): State {
  return {
    ...state,
    cart: [],
    sentOrder: { items: [...(state.sentOrder?.items ?? []), ...state.cart], at: state.sentOrder?.at ?? now },
  };
}

/** True when the table cannot be sent: empty, or any dish clashes with its own guest. */
export function tableBlocked(state: State) {
  if (!state.cart.length) return true;
  return state.cart.some((item) => {
    const guest = state.guests.find((g) => g.id === item.guestId);
    return !guest || !canAddDish(guest, item.dish);
  });
}

export function isKnownTable(params: { restaurantId?: string; tableId?: string }) {
  return params.restaurantId === restaurant.id && params.tableId === restaurant.table;
}

/** Only a real table link counts as a QR scan. */
export function shouldTrackQr(path: string, params: { restaurantId?: string; tableId?: string }) {
  return path.startsWith('/t/') && isKnownTable(params);
}
