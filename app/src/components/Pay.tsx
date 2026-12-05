import { useState } from 'react';
import type { CartItem } from '../lib/session';
import { track } from '../lib/analytics';
import { Icon } from './Icon';

export function Pay({ items, next }: { items: CartItem[]; next: () => void }) {
  const [split, setSplit] = useState(false);
  const [count, setCount] = useState(2);
  const [paid, setPaid] = useState(false);
  const total = items.reduce((n, x) => n + x.dish.price, 0);
  return (
    <>
      <header className="heading">
        <div className="eyebrow">THE BILL</div>
        <h1>
          Choose how to pay the <i>table.</i>
        </h1>
        <p>Pay here in the prototype, or pay your server the usual way.</p>
      </header>
      <div className="summary">
        <span>Table total</span>
        <strong>₹{total}</strong>
      </div>
      <label className="consent">
        <input type="checkbox" checked={split} onChange={(e) => setSplit(e.target.checked)} /> Split the bill equally
      </label>
      {split && (
        <div className="input-row">
          <label htmlFor="count">People</label>
          <input
            id="count"
            type="number"
            min="2"
            max="20"
            value={count}
            onChange={(e) => setCount(Math.max(2, Number(e.target.value) || 2))}
          />
          <strong>₹{Math.ceil(total / count)} each</strong>
        </div>
      )}
      {paid && (
        <p role="status" className="success">
          Payment recorded for this prototype.
        </p>
      )}
      <div className="bottom">
        <button
          className="primary"
          onClick={() => {
            setPaid(true);
            track('payment_selected', { method: 'prototype' });
          }}
        >
          <span>Pay in prototype</span>
          <span className="arrow">
            <Icon name="arrow" />
          </span>
        </button>
        <button
          className="outline"
          onClick={() => {
            track('payment_selected', { method: 'usual' });
            next();
          }}
        >
          Pay the usual way{' '}
          <span>
            <Icon name="arrow" />
          </span>
        </button>
        {paid && (
          <button className="text-button" onClick={next}>
            Continue to rate dishes
          </button>
        )}
      </div>
    </>
  );
}
