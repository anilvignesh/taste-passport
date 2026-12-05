import { Heading, Options, useGoAfterTap } from '../components/ui';
import type { Spice } from '../data/mock';
import { useApp } from '../state/AppContext';

export function StarterSpice() {
  const { current, updateGuest } = useApp();
  const goAfterTap = useGoAfterTap();
  return (
    <>
      <Heading
        eyebrow="YOUR TASTE STARTER · 01 / 03"
        title={
          <>
            How much spice do you <i>like?</i>
          </>
        }
        sub={`Let’s get to know ${current.name === 'You' ? 'you' : current.name}. Three quick taps, then the good part.`}
      />
      <Options
        items={['mild', 'medium', 'very spicy']}
        selected={[current.spice]}
        onClick={(x) => {
          if (goAfterTap('2.2')) updateGuest({ spice: x as Spice });
        }}
      />
      <div className="bottom fine">Your picks get better as we learn what you love.</div>
    </>
  );
}
