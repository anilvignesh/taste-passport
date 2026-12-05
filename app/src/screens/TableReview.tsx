import { Fragment, useEffect, useState } from 'react';
import { Icon } from '../components/Icon';
import { DishWarning, Heading, Primary, TextButton, UNCONFIRMED_TEXT } from '../components/ui';
import { tableBlocked, type CartItem } from '../lib/session';
import { useApp } from '../state/AppContext';

export function TableReview() {
  const { state, setState, confirmed, send, go } = useApp();
  const total = state.cart.reduce((n, x) => n + x.dish.price, 0);
  const sentCount = state.sentOrder?.items.length ?? 0;
  const [removed, setRemoved] = useState<{ item: CartItem; index: number } | null>(null);
  useEffect(() => {
    if (!removed) return;
    const t = window.setTimeout(() => setRemoved(null), 5000);
    return () => clearTimeout(t);
  }, [removed]);
  const remove = (i: number) => {
    setRemoved({ item: state.cart[i], index: i });
    setState((s) => ({ ...s, cart: s.cart.filter((_, j) => j !== i) }));
  };
  const undo = () => {
    if (!removed) return;
    setState((s) => ({
      ...s,
      cart: [...s.cart.slice(0, removed.index), removed.item, ...s.cart.slice(removed.index)],
    }));
    setRemoved(null);
  };
  const undoRow = removed && (
    <div className="undo-row" role="status">
      <span>Removed {removed.item.dish.name}</span>
      <TextButton label="Undo" onClick={undo} />
    </div>
  );
  return (
    <>
      <Heading
        eyebrow="THE WHOLE TABLE"
        title={
          <>
            Check the table before it goes to the <i>kitchen.</i>
          </>
        }
        sub="Each dish is checked against its guest’s diet and allergies."
      />
      {state.cart.map((item, i) => {
        const guest = state.guests.find((g) => g.id === item.guestId);
        return (
          <Fragment key={`${item.dish.id}-${i}`}>
            {removed?.index === i && undoRow}
            <div className="review-item">
              <div>
                <strong>{item.dish.name}</strong>
                <p>
                  {guest?.name ?? 'Guest no longer at the table'} · {item.spice} · ₹{item.dish.price}
                </p>
                {guest && <DishWarning dish={item.dish} guest={guest} />}
              </div>
              <button aria-label={`Remove ${item.dish.name}`} onClick={() => remove(i)}>
                <Icon name="close" />
              </button>
            </div>
          </Fragment>
        );
      })}
      {removed && removed.index >= state.cart.length && undoRow}
      {!state.cart.length && !removed && (
        <div className="empty">Your table is empty. Add a dish from your picks to get started.</div>
      )}
      {sentCount > 0 && (
        <div className="summary">
          <span>Already with the kitchen</span>
          <strong>
            {sentCount} {sentCount === 1 ? 'dish' : 'dishes'}
          </strong>
        </div>
      )}
      <div className="summary">
        <span>Estimated wait</span>
        <strong>15–25 min</strong>
      </div>
      <div className="summary">
        <span>Total</span>
        <strong>₹{total}</strong>
      </div>
      <p className="fine">{confirmed ? 'Allergy checks use restaurant-confirmed ingredients.' : UNCONFIRMED_TEXT}</p>
      <div className="bottom">
        <Primary label="Send to kitchen" onClick={send} disabled={tableBlocked(state)} />
        <TextButton label="Add more dishes" onClick={() => go('3.1')} />
      </div>
    </>
  );
}
