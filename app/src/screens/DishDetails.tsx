import { useState } from 'react';
import { Icon } from '../components/Icon';
import { useCloseSheet } from '../components/Sheet';
import { DishWarning, Heading, prefersReducedMotion, SectionLabel, UnconfirmedNote } from '../components/ui';
import type { Spice } from '../data/mock';
import { canAddDish } from '../lib/ranking';
import { useApp } from '../state/AppContext';

/** Shown as a sheet over picks or the full menu. */
export function DishDetails() {
  const { chosen, current, dishSpice, setDishSpice, addDish } = useApp();
  const close = useCloseSheet();
  const [added, setAdded] = useState(false);
  const words = chosen.name.split(' ');
  const add = () => {
    if (added || !addDish()) return;
    setAdded(true);
    window.setTimeout(close, prefersReducedMotion() ? 0 : 600);
  };
  return (
    <>
      <Heading
        level={2}
        eyebrow="TODAY’S MENU"
        title={
          <>
            {words.slice(0, -1).join(' ')} <i>{words.slice(-1)}</i>
          </>
        }
        sub={chosen.description}
      />
      <div className="detail-price">
        ₹{chosen.price} <span className="mono">· {chosen.cuisine}</span>
      </div>
      <DishWarning dish={chosen} />
      <UnconfirmedNote />
      <SectionLabel>INGREDIENTS</SectionLabel>
      <p>{chosen.ingredients.join(' · ')}</p>
      <SectionLabel>SPICE FOR THIS DISH</SectionLabel>
      <div className="chips">
        {(['mild', 'medium', 'very spicy'] as Spice[]).map((x) => (
          <button
            key={x}
            className={`chip ${dishSpice === x ? 'active' : ''}`}
            aria-pressed={dishSpice === x}
            onClick={() => setDishSpice(x)}
          >
            {x}
          </button>
        ))}
      </div>
      <div className="bottom">
        <button className="primary" onClick={add} disabled={!canAddDish(current, chosen)} aria-live="polite">
          <span>{added ? `Added for ${current.name}` : `Add for ${current.name}`}</span>
          <span className="arrow" aria-hidden="true">
            <Icon name={added ? 'check' : 'arrow'} />
          </span>
        </button>
      </div>
    </>
  );
}
