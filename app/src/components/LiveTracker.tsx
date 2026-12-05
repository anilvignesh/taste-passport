import { useEffect, useState } from 'react';
import type { SentOrder } from '../lib/session';

export function LiveTracker({ order }: { order?: SentOrder }) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);
  if (!order?.items.length)
    return <div className="empty">No dishes are being prepared yet. Send your table’s order to the kitchen first.</div>;
  const elapsed = Math.floor((now - order.at) / 1000);
  const rows = order.items
    .map((item, i) => ({ item, i, left: Math.max(0, item.dish.eta * 60 - elapsed) }))
    .sort((a, b) => a.left - b.left || a.i - b.i);
  return (
    <>
      {rows.map(({ item, i, left }, rank) => (
        <div className={`review-item ${left === 0 ? 'fp-rise' : ''}`} key={`${item.dish.id}-${i}-${left === 0}`}>
          <div>
            <strong>{item.dish.name}</strong>
            <p>
              {left > 0 && <span className="live" aria-hidden="true" />}
              {left === 0 ? 'Ready' : rank === 0 ? 'Eat this first' : 'Being prepared'}
            </p>
          </div>
          <span className="mono">
            {Math.floor(left / 60)}:{String(left % 60).padStart(2, '0')} MIN
          </span>
        </div>
      ))}
    </>
  );
}
