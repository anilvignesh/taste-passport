import { useLayoutEffect, useRef } from 'react';
import { Icon } from '../components/Icon';
import { DishCard, Heading, prefersReducedMotion, Primary, TextButton, UnconfirmedNote } from '../components/ui';
import { menu, restaurant } from '../data/mock';
import { rankDishes } from '../lib/ranking';
import { useApp } from '../state/AppContext';

const COUNT = ['No', 'One', 'Two', 'Three', 'Four', 'Five'];

export function Picks() {
  const { state, current, confirmed, go, markStarterStart } = useApp();
  const picks = rankDishes(current, menu, state.tune, confirmed);
  const who = current.name === 'You' ? 'you' : current.name;
  const n = picks.length;
  const list = useRef<HTMLDivElement>(null);
  const lastTops = useRef(new Map<string, number>());
  const order = picks.map((x) => x.dish.id).join(',');
  // When picks reorder (after tuning), slide each card from its old place to its new one.
  useLayoutEffect(() => {
    const cards = [...(list.current?.querySelectorAll<HTMLElement>('[data-dish]') ?? [])];
    const tops = new Map(cards.map((el) => [el.dataset.dish!, el.getBoundingClientRect().top]));
    if (!prefersReducedMotion() && lastTops.current.size) {
      for (const el of cards) {
        const before = lastTops.current.get(el.dataset.dish!);
        const after = tops.get(el.dataset.dish!)!;
        const frames =
          before === undefined
            ? [
                { opacity: 0, transform: 'translateY(8px)' },
                { opacity: 1, transform: 'none' },
              ]
            : before !== after
              ? [{ transform: `translateY(${before - after}px)` }, { transform: 'none' }]
              : null;
        if (frames) el.animate(frames, { duration: 300, easing: 'cubic-bezier(.2,.8,.2,1)' });
      }
    }
    lastTops.current = tops;
  }, [order]);
  if (current.diet === '')
    return (
      <>
        <Heading
          eyebrow={`${restaurant.name.toUpperCase()} · TABLE ${restaurant.table}`}
          title={
            <>
              Finish {who === 'you' ? 'your' : `${who}’s`} <i>questions.</i>
            </>
          }
          sub="Three quick taps on spice, diet and allergies, then the picks appear here."
        />
        <div className="bottom">
          <Primary
            label="Answer the three questions"
            onClick={() => {
              markStarterStart();
              go('2.1');
            }}
          />
          <TextButton label="Switch guest" onClick={() => go('3.5')} />
        </div>
      </>
    );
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
      <div ref={list}>
        {picks.map((x) => (
          <div key={x.dish.id} data-dish={x.dish.id}>
            <DishCard dish={x.dish} reason={x.reason} />
          </div>
        ))}
      </div>
      <button className="outline" onClick={() => go('3.3')}>
        Browse full menu{' '}
        <span>
          <Icon name="arrow" />
        </span>
      </button>
      <div className="bottom">
        <button className="primary" onClick={() => go('3.6')}>
          <span>
            Review table
            {state.cart.length > 0 && (
              <span key={state.cart.length} className="fp-rise" style={{ display: 'inline-block' }}>
                &nbsp;· {state.cart.length}
              </span>
            )}
          </span>
          <span className="arrow" aria-hidden="true">
            <Icon name="arrow" />
          </span>
        </button>
        <TextButton label="Edit passport" onClick={() => go('2.8')} />
      </div>
    </>
  );
}
