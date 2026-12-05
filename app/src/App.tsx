import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { Icon } from './components/Icon';
import { Sheet } from './components/Sheet';
import { menu, restaurant, type Dish, type Passport, type Spice } from './data/mock';
import { track } from './lib/analytics';
import { canAddDish, rankDishes, SPICE_TUNES, type Tune } from './lib/ranking';
import {
  isKnownTable,
  learnFromOrder,
  load,
  loadBook,
  markPaid,
  restorePassport,
  save,
  saveToBook,
  sendOrder,
  shouldTrackQr,
  startPassport,
  storeBook,
  type Book,
} from './lib/session';
import { ENABLE_ACCOUNT_LINKING } from './config';
import { withAnswerTags } from './lib/tags';
import { SCREENS } from './screens';
import { ScreenIndex } from './screens/ScreenIndex';
import { EmptyState, ErrorState, LoadingState, NotFound } from './screens/StatePreview';
import { AppContext, type App as AppValue } from './state/AppContext';

const HOME = `/t/${restaurant.id}/${restaurant.table}`;
/** Screens shown as a bottom sheet over another screen. */
const SHEETS = ['3.2', '3.4'];

function screenId(path: string) {
  if (path.startsWith('/t/')) return '1.1';
  if (path.startsWith('/screen/')) return path.split('/')[2];
  if (path === '/screens') return 'index';
  return 'not-found';
}

function useOnline() {
  const [online, setOnline] = useState(navigator.onLine);
  useEffect(() => {
    const on = () => setOnline(navigator.onLine);
    window.addEventListener('online', on);
    window.addEventListener('offline', on);
    return () => {
      window.removeEventListener('online', on);
      window.removeEventListener('offline', on);
    };
  }, []);
  return online;
}

function trackQrOnce(params: { restaurantId?: string; tableId?: string }) {
  const key = `qr:${params.restaurantId}:${params.tableId}`;
  try {
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, '1');
  } catch {
    // Without session storage, count the scan anyway.
  }
  track('qr_opened', { restaurant: params.restaurantId, table: params.tableId });
}

export function App() {
  const navigate = useNavigate();
  const params = useParams();
  const { pathname: path } = useLocation();
  const [query] = useSearchParams();
  const seen = useRef<string[]>([path]);
  const id = screenId(path);
  const stateView = query.get('state');
  const online = useOnline();

  const [state, setState] = useState(load);
  const [selectedDish, setSelectedDish] = useState('d1');
  const [dishSpice, setDishSpice] = useState<Spice>('medium');
  const [source, setSource] = useState('Swiggy');
  const [authFlow, setAuthFlow] = useState<'save' | 'login'>('save');
  const [sheetBase, setSheetBase] = useState('3.1');
  const starterAt = useRef(Date.now());
  const signupPhone = useRef('');
  const [book, setBook] = useState<Book>(loadBook);
  const updateBook = (next: Book) => {
    setBook(next);
    storeBook(next);
  };

  const current = state.guests.find((g) => g.id === state.active) || state.guests[0];
  const chosen = menu.find((d) => d.id === selectedDish) || menu[0];

  useEffect(() => save(state), [state]);
  useEffect(() => {
    if (path === '/signup') window.location.replace('/signup/index.html');
    if (path === '/') navigate(HOME, { replace: true });
    const phone = query.get('phone') ?? '';
    if (/^\d{10}$/.test(phone)) {
      signupPhone.current = phone;
      setState((s) => ({ ...s, phone }));
    }
    if (query.get('mode') === 'login') setAuthFlow('login');
  }, [path, query]);
  useEffect(() => {
    const flag = query.get('ingredients');
    if (flag === 'unconfirmed' || flag === 'confirmed')
      setState((s) => ({ ...s, ingredientsConfirmed: flag === 'confirmed' }));
  }, [query]);
  useEffect(() => {
    if (seen.current[seen.current.length - 1] !== path) seen.current.push(path);
  }, [path]);
  useEffect(() => {
    track('screen_viewed', { screen: id });
    if (shouldTrackQr(path, params)) trackQrOnce(params);
    if (!SHEETS.includes(id)) window.scrollTo(0, 0);
    // Move focus to the new screen's heading (or the open sheet's) so keyboard and screen-reader users follow.
    const heading =
      document.querySelector<HTMLElement>('[role=dialog] h2') ?? document.querySelector<HTMLElement>('main h1');
    heading?.focus({ preventScroll: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [path]);

  const go = (n: string) => navigate(`/screen/${n}`);
  const goHome = () => navigate(HOME);
  const back = () => {
    if (seen.current.length > 1) {
      seen.current.pop();
      navigate(-1);
      return;
    }
    const index = SCREENS.findIndex((s) => s.id === id);
    const previous = index > 0 ? SCREENS[index - 1].id : '1.1';
    navigate(previous === '1.1' ? HOME : `/screen/${previous}`, { replace: true });
  };

  const updateGuest = (patch: Partial<Passport>) =>
    setState((s) => ({
      ...s,
      guests: s.guests.map((g) => {
        if (g.id !== s.active) return g;
        const next = { ...g, ...patch };
        if ('spice' in patch || 'diet' in patch || 'allergies' in patch) next.tags = withAnswerTags(g, next);
        return next;
      }),
    }));

  const app: AppValue = {
    state,
    setState,
    current,
    chosen,
    confirmed: state.ingredientsConfirmed,
    id,
    go,
    goHome,
    dishSpice,
    setDishSpice,
    source,
    setSource,
    authFlow,
    setAuthFlow,
    sheetBase,
    markStarterStart: () => (starterAt.current = Date.now()),
    updateGuest,
    toggleAllergy: (a) =>
      updateGuest({
        allergies: current.allergies.includes(a) ? current.allergies.filter((x) => x !== a) : [...current.allergies, a],
      }),
    toggleTune: (t: Tune) =>
      setState((s) => ({
        ...s,
        tune: s.tune.includes(t)
          ? s.tune.filter((x) => x !== t)
          : [...s.tune.filter((x) => !(SPICE_TUNES.includes(t) && SPICE_TUNES.includes(x))), t],
      })),
    openDish: (dish: Dish) => {
      setSelectedDish(dish.id);
      setDishSpice(dish.spice);
      if (!SHEETS.includes(id)) setSheetBase(id);
      go('3.4');
    },
    addDish: () => {
      if (!canAddDish(current, chosen)) return false;
      const recommended = rankDishes(current, menu, state.tune, state.ingredientsConfirmed).some(
        (x) => x.dish.id === chosen.id,
      );
      setState((s) => ({
        ...s,
        cart: [...s.cart, { dish: chosen, guestId: s.active, spice: dishSpice, recommended }],
      }));
      return true;
    },
    finishStarter: () => {
      track('starter_completed', { seconds: Math.round((Date.now() - starterAt.current) / 1000), guest: current.id });
      go(ENABLE_ACCOUNT_LINKING ? '2.4' : '2.6');
    },
    startNew: () => {
      setState((s) => ({ ...startPassport(s), phone: signupPhone.current }));
      starterAt.current = Date.now();
    },
    restore: (p) => setState((s) => restorePassport(s, p)),
    send: () => {
      state.cart
        .filter((item) => item.recommended)
        .forEach((item) => track('pick_ordered', { dish: item.dish.id, guest: item.guestId }));
      track('order_sent', { items: state.cart.length, total: state.cart.reduce((n, x) => n + x.dish.price, 0) });
      setState((s) => sendOrder(s, Date.now()));
      go('3.7');
    },
    book,
    openSave: () => {
      setAuthFlow('save');
      go(state.phone.length === 10 ? '1.4' : '1.3');
    },
    savePassport: (phone) => {
      updateBook(saveToBook(book, phone, current));
      setState((s) => ({ ...s, saved: true }));
    },
    learnFromMeal: () => {
      const items = state.sentOrder?.items ?? [];
      const guests = state.guests.map((g) => learnFromOrder(g, items, state.rated));
      setState((s) => ({ ...s, guests }));
      const me = guests.find((g) => g.id === state.active);
      if (state.saved && state.phone.length === 10 && me) updateBook(saveToBook(book, state.phone, me));
    },
    pay: () => setState(markPaid),
    endVisit: () => {
      setState((s) => startPassport(s));
      signupPhone.current = '';
      navigate(HOME);
    },
  };

  let content: ReactNode;
  let sheet: ReactNode = null;
  const isSheet = SHEETS.includes(id);
  // A sheet sits over the screen it was opened from: Tune over picks, Dish details over picks or the full menu.
  const baseId = isSheet ? (id === '3.2' ? '3.1' : sheetBase) : id;
  const Screen = SCREENS.find((s) => s.id === baseId)?.Screen;
  if (isSheet && !stateView) {
    const SheetScreen = SCREENS.find((s) => s.id === id)!.Screen;
    sheet = (
      <Sheet
        key={id}
        label={id === '3.2' ? 'Tune your picks' : chosen.name}
        onClose={() => navigate(`/screen/${baseId}`, { replace: true })}
      >
        <SheetScreen />
      </Sheet>
    );
  }
  if (id === 'index') content = <ScreenIndex />;
  else if (
    (path.startsWith('/t/') && !isKnownTable(params)) ||
    stateView === 'error' ||
    stateView === 'offline' ||
    !online
  )
    content = <ErrorState offline={stateView === 'offline' || !online} />;
  else if (stateView === 'loading') content = <LoadingState />;
  else if (stateView === 'empty') content = <EmptyState />;
  else content = Screen ? <Screen /> : <NotFound />;

  return (
    <AppContext.Provider value={app}>
      <main className="phone">
        <div className="topbar">
          <Link to={HOME} className="brand">
            TASTE PASSPORT
          </Link>
          <Link to="/screens" className="index-link">
            All screens
          </Link>
        </div>
        {baseId !== 'index' && baseId !== '1.1' && (
          <button className="back" onClick={back} aria-label="Go back">
            <Icon name="back" />
          </button>
        )}
        <div className="screen-enter" key={baseId}>
          {content}
        </div>
        {sheet}
      </main>
    </AppContext.Provider>
  );
}
