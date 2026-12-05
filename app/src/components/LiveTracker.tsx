import { useEffect, useRef, useState } from 'react';
import type { Dish } from '../data/mock';
export function LiveTracker({ cart, orderedAt }: { cart: { dish: Dish }[]; orderedAt?: number }) {
  const [now, setNow] = useState(Date.now());
  const fallbackStart = useRef(Date.now());
  useEffect(() => { const timer = window.setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(timer); }, []);
  const sorted = [...cart].sort((a, b) => Number(b.dish.traits.includes('light')) - Number(a.dish.traits.includes('light')) || a.dish.eta - b.dish.eta);
  return cart.length ? <>{sorted.map((item, i) => { const seconds = Math.max(0, item.dish.eta * 60 - Math.floor((now - (orderedAt ?? fallbackStart.current)) / 1000)); return <div className="review-item" key={`${item.dish.id}-${i}`}><div><strong>{item.dish.name}</strong><p>{i === 0 ? 'Eat this first' : 'Being prepared'}</p></div><span className="mono">{Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, '0')} MIN</span></div>; })}</> : <div className="empty">No dishes are being prepared yet. Add dishes to your table first.</div>;
}
