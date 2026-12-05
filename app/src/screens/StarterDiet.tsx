import { Heading, Options, useGoAfterTap } from '../components/ui';
import type { Diet } from '../data/mock';
import { useApp } from '../state/AppContext';

export function StarterDiet() {
  const { current, updateGuest } = useApp();
  const goAfterTap = useGoAfterTap();
  return (
    <>
      <Heading
        eyebrow="YOUR TASTE STARTER · 02 / 03"
        title={
          <>
            How do you <i>eat?</i>
          </>
        }
        sub="Choose the way you like to eat."
      />
      <Options
        items={['veg', 'eggetarian', 'non-veg', 'vegan', 'jain']}
        selected={[current.diet]}
        onClick={(x) => {
          if (goAfterTap('2.3')) updateGuest({ diet: x as Diet });
        }}
      />
    </>
  );
}
