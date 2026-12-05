import { Scratch } from '../components/Scratch';
import { Heading, Primary, TextButton } from '../components/ui';
import { offers } from '../data/mock';
import { track } from '../lib/analytics';
import { useApp } from '../state/AppContext';

export function ScratchCards() {
  const { state, current, updateGuest, go } = useApp();
  return (
    <>
      <Heading
        eyebrow="A LITTLE SOMETHING EXTRA"
        title={
          <>
            Scratch to reveal your <i>offers.</i>
          </>
        }
        sub="One card for every app you link. Scratch to reveal an offer nearby."
      />
      {state.linked.length ? (
        state.linked.slice(0, 3).map((x, i) => (
          <Scratch
            key={x}
            source={x}
            offer={offers[i]}
            saved={current.savedOffers.includes(offers[i].code)}
            onReveal={() => {
              if (!current.savedOffers.includes(offers[i].code))
                updateGuest({ savedOffers: [...current.savedOffers, offers[i].code] });
              track('reward_revealed', { source: x });
            }}
          />
        ))
      ) : (
        <div className="empty">No cards yet. Link a food app to earn one.</div>
      )}
      <div className="bottom">
        <Primary label="Continue to pay" onClick={() => go('4.3')} />
        <TextButton label="Back to connections" onClick={() => go('4.2')} />
      </div>
    </>
  );
}
