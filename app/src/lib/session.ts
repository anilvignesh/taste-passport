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
  /** True once the bill is settled, in the app or the usual way. Ends the open order. */
  paid?: boolean;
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
  return {
    ...fresh(state.ingredientsConfirmed),
    guests: [passport],
    active: passport.id,
    saved: true,
    phone: state.phone,
  };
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

/** The order is open from "Send to kitchen" until the bill is paid. */
export const hasOpenOrder = (state: State) => !!state.sentOrder?.items.length && !state.paid;

export const markPaid = (state: State): State => ({ ...state, paid: true });

/** After a meal: add the cuisines of this guest's dishes, except ones they rated "Not for me". */
export function learnFromOrder(passport: Passport, items: CartItem[], rated: Record<string, string>): Passport {
  const cuisines = [...passport.cuisines];
  items.forEach((item, i) => {
    if (item.guestId !== passport.id || rated[String(i)]?.startsWith('Not for me')) return;
    if (!cuisines.includes(item.dish.cuisine)) cuisines.push(item.dish.cuisine);
  });
  return { ...passport, cuisines };
}

/** Passports saved on this phone, filed by phone number. There is no server in this prototype. */
export type Book = { byPhone: Record<string, Passport[]>; last?: { phone: string; passportId: string } };

const BOOK_KEY = 'taste-passport-book';

export const emptyBook = (): Book => ({ byPhone: {} });

export function saveToBook(book: Book, phone: string, passport: Passport): Book {
  const others = (book.byPhone[phone] ?? []).filter((p) => p.id !== passport.id);
  return { byPhone: { ...book.byPhone, [phone]: [...others, passport] }, last: { phone, passportId: passport.id } };
}

export const passportsFor = (book: Book, phone: string) => book.byPhone[phone] ?? [];

export function lastPassport(book: Book) {
  if (!book.last) return undefined;
  return passportsFor(book, book.last.phone).find((p) => p.id === book.last!.passportId);
}

export function loadBook(): Book {
  try {
    const saved = localStorage.getItem(BOOK_KEY);
    return saved ? { ...emptyBook(), ...JSON.parse(saved) } : emptyBook();
  } catch {
    return emptyBook();
  }
}

export function storeBook(book: Book) {
  try {
    localStorage.setItem(BOOK_KEY, JSON.stringify(book));
  } catch {
    // Without storage the passport lasts only for this visit.
  }
}
