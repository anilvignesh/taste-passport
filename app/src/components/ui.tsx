import type { ReactNode } from 'react';
import type { Dish, Passport } from '../data/mock';
import { allergyClashes } from '../lib/ranking';
import { useApp } from '../state/AppContext';
import { Icon } from './Icon';

export const UNCONFIRMED_TEXT =
  'Ingredients not confirmed by the restaurant — dishes may contain allergens that aren’t listed. Check with your server.';

export function Heading({ eyebrow, title, sub }: { eyebrow: string; title: ReactNode; sub?: string }) {
  return (
    <header className="heading">
      <div className="eyebrow">{eyebrow}</div>
      <h1>{title}</h1>
      {sub && <p>{sub}</p>}
    </header>
  );
}

export function Primary({
  label,
  onClick,
  disabled = false,
}: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
}) {
  return (
    <button className="primary" disabled={disabled} onClick={onClick}>
      <span>{label}</span>
      <span className="arrow" aria-hidden="true">
        <Icon name="arrow" />
      </span>
    </button>
  );
}

export function TextButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button className="text-button" onClick={onClick}>
      {label}
    </button>
  );
}

export const SectionLabel = ({ children }: { children: ReactNode }) => <div className="section-label">{children}</div>;

export function Options({
  items,
  selected,
  onClick,
}: {
  items: string[];
  selected: string[];
  onClick: (x: string) => void;
}) {
  return (
    <div className="options">
      {items.map((x) => (
        <button
          key={x}
          className={`option ${selected.includes(x) ? 'selected' : ''}`}
          aria-pressed={selected.includes(x)}
          onClick={() => onClick(x)}
        >
          <span>{x}</span>
          <span aria-hidden="true">{selected.includes(x) ? <Icon name="check" /> : <Icon name="add" />}</span>
        </button>
      ))}
    </div>
  );
}

export function UnconfirmedNote() {
  const { confirmed } = useApp();
  return confirmed ? null : <p className="warning">{UNCONFIRMED_TEXT}</p>;
}

export function DishWarning({ dish, guest }: { dish: Dish; guest?: Passport }) {
  const { current } = useApp();
  const g = guest ?? current;
  const clash = allergyClashes(g, dish);
  const dietClash = g.diet !== '' && !dish.diets.includes(g.diet);
  return (
    <>
      {clash.length > 0 && <p className="warning">Allergy clash: {clash.join(', ')}. Please choose another dish.</p>}
      {dietClash && (
        <p className="warning">
          Does not fit {g.name}'s {g.diet} diet.
        </p>
      )}
    </>
  );
}

export function DishCard({ dish, reason }: { dish: Dish; reason?: string }) {
  const { openDish } = useApp();
  return (
    <button className="dish" onClick={() => openDish(dish)}>
      <span className="dish-copy">
        <strong>{dish.name}</strong>
        <span>{dish.description}</span>
        {reason && <em>{reason}</em>}
        <span className="mono">
          {dish.spice} · {dish.cuisine}
        </span>
        <DishWarning dish={dish} />
      </span>
      <span className="dish-price">
        ₹{dish.price}
        <span aria-hidden="true">
          <Icon name="arrow" />
        </span>
      </span>
    </button>
  );
}
