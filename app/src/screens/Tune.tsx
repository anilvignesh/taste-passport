import { Heading, Primary, TextButton } from '../components/ui';
import type { Tune as TuneChip } from '../lib/ranking';
import { useApp } from '../state/AppContext';

const CHIPS: TuneChip[] = ['mild', 'medium', 'very spicy', 'tangy', 'creamy', 'light', 'budget'];

export function Tune() {
  const { state, setState, toggleTune, go } = useApp();
  return (
    <>
      <Heading
        eyebrow="MAKE IT YOURS"
        title={
          <>
            Tune your <i>picks.</i>
          </>
        }
        sub="Pick one spice level and any flavours. We’ll reshuffle your picks."
      />
      <div className="chips large">
        {CHIPS.map((t) => (
          <button
            key={t}
            className={`chip ${state.tune.includes(t) ? 'active' : ''}`}
            aria-pressed={state.tune.includes(t)}
            onClick={() => toggleTune(t)}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="bottom">
        <Primary label="Show my picks" onClick={() => go('3.1')} />
        <TextButton label="Clear all" onClick={() => setState((s) => ({ ...s, tune: [] }))} />
      </div>
    </>
  );
}
