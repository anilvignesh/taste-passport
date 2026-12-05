import { createContext, useContext, type Dispatch, type SetStateAction } from 'react';
import type { Dish, Passport, Spice } from '../data/mock';
import type { Tune } from '../lib/ranking';
import type { State } from '../lib/session';

export type App = {
  state: State;
  setState: Dispatch<SetStateAction<State>>;
  current: Passport;
  chosen: Dish;
  confirmed: boolean;
  id: string;
  go: (screen: string) => void;
  goHome: () => void;
  dishSpice: Spice;
  setDishSpice: (s: Spice) => void;
  source: string;
  setSource: (s: string) => void;
  saveFlow: boolean;
  setSaveFlow: (v: boolean) => void;
  markStarterStart: () => void;
  updateGuest: (patch: Partial<Passport>) => void;
  toggleAllergy: (a: string) => void;
  toggleTune: (t: Tune) => void;
  openDish: (dish: Dish) => void;
  addDish: () => void;
  finishStarter: () => void;
  startNew: () => void;
  restore: (p: Passport) => void;
  send: () => void;
};

export const AppContext = createContext<App | null>(null);

export function useApp() {
  const app = useContext(AppContext);
  if (!app) throw new Error('useApp must be used inside AppContext');
  return app;
}
