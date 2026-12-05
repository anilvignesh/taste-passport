import { Icon } from '../components/Icon';
import { DishWarning, Heading, Primary, TextButton, UNCONFIRMED_TEXT } from '../components/ui';
import { tableBlocked } from '../lib/session';
import { useApp } from '../state/AppContext';

export function TableReview() {
  const { state, setState, confirmed, send, go } = useApp();
  const total = state.cart.reduce((n, x) => n + x.dish.price, 0);
  const sentCount = state.sentOrder?.items.length ?? 0;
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
      {state.cart.length ? (
        state.cart.map((item, i) => {
          const guest = state.guests.find((g) => g.id === item.guestId);
          return (
            <div className="review-item" key={`${item.dish.id}-${i}`}>
              <div>
                <strong>{item.dish.name}</strong>
                <p>
                  {guest?.name ?? 'Guest no longer at the table'} · {item.spice} · ₹{item.dish.price}
                </p>
                {guest && <DishWarning dish={item.dish} guest={guest} />}
              </div>
              <button
                aria-label={`Remove ${item.dish.name}`}
                onClick={() => setState((s) => ({ ...s, cart: s.cart.filter((_, j) => j !== i) }))}
              >
                <Icon name="close" />
              </button>
            </div>
          );
        })
      ) : (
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
