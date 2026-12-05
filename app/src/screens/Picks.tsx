import { Icon } from '../components/Icon';
import { DishCard, Heading, Primary, TextButton, UnconfirmedNote } from '../components/ui';
import { menu, restaurant } from '../data/mock';
import { rankDishes } from '../lib/ranking';
import { useApp } from '../state/AppContext';

const COUNT = ['No', 'One', 'Two', 'Three', 'Four', 'Five'];

export function Picks() {
  const { state, current, confirmed, go } = useApp();
  const picks = rankDishes(current, menu, state.tune, confirmed);
  const who = current.name === 'You' ? 'you' : current.name;
  const n = picks.length;
  return (
    <>
      <Heading
        eyebrow={`${restaurant.name.toUpperCase()} · TABLE ${restaurant.table}`}
        title={
          n ? (
            <>
              {COUNT[n]} {n === 1 ? 'pick' : 'picks'} for <i>{who},</i> from tonight’s menu.
            </>
          ) : (
            <>
              Nothing fits <i>yet.</i>
            </>
          )
        }
        sub={
          n
            ? 'Every pick fits your diet and allergies. Tap a dish to see what’s in it.'
            : 'No dish on tonight’s menu fits these answers. Edit your passport or ask your server.'
        }
      />
      <div className="guest-row">
        <button className="guest-switch" onClick={() => go('3.5')}>
          {current.name} <Icon name="chevron" />
        </button>
        <button className="subtle" onClick={() => go('3.5')}>
          + Add a guest
        </button>
      </div>
      <div className="toolbar">
        <span className="section-label">{n === 1 ? 'YOUR PICK' : `YOUR ${COUNT[n].toUpperCase()} PICKS`}</span>
        <button onClick={() => go('3.2')}>
          Tune <Icon name="add" />
        </button>
      </div>
      <UnconfirmedNote />
      {picks.map((x) => (
        <DishCard key={x.dish.id} dish={x.dish} reason={x.reason} />
      ))}
      <button className="outline" onClick={() => go('3.3')}>
        Browse full menu{' '}
        <span>
          <Icon name="arrow" />
        </span>
      </button>
      <div className="bottom">
        <Primary
          label={`Review table${state.cart.length ? ` · ${state.cart.length}` : ''}`}
          onClick={() => go('3.6')}
        />
        <TextButton label="Edit passport" onClick={() => go('2.8')} />
      </div>
    </>
  );
}
