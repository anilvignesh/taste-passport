import { DishWarning, Heading, Primary, SectionLabel, TextButton, UnconfirmedNote } from '../components/ui';
import type { Spice } from '../data/mock';
import { canAddDish } from '../lib/ranking';
import { useApp } from '../state/AppContext';

export function DishDetails() {
  const { chosen, current, dishSpice, setDishSpice, addDish, go } = useApp();
  const words = chosen.name.split(' ');
  return (
    <>
      <Heading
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
        <Primary label={`Add for ${current.name}`} onClick={addDish} disabled={!canAddDish(current, chosen)} />
        <TextButton label="Back to menu" onClick={() => go('3.3')} />
      </div>
    </>
  );
}
