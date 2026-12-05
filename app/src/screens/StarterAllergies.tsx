import { Heading, Options, Primary, UnconfirmedNote } from '../components/ui';
import { ALLERGIES } from '../data/mock';
import { useApp } from '../state/AppContext';

export function StarterAllergies() {
  const { current, toggleAllergy, finishStarter } = useApp();
  return (
    <>
      <Heading
        eyebrow="YOUR TASTE STARTER · 03 / 03"
        title={
          <>
            Which allergies should we <i>check?</i>
          </>
        }
        sub="Select all allergies that apply. We’ll check them against the menu."
      />
      <Options items={ALLERGIES} selected={current.allergies} onClick={toggleAllergy} />
      <UnconfirmedNote />
      <div className="bottom">
        <Primary label={current.allergies.length ? 'Build my passport' : 'None of these'} onClick={finishStarter} />
      </div>
    </>
  );
}
