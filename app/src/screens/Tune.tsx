import { useCloseSheet } from '../components/Sheet';
import { Heading, Primary, TextButton } from '../components/ui';
import type { Tune as TuneChip } from '../lib/ranking';
import { useApp } from '../state/AppContext';

const CHIPS: TuneChip[] = ['mild', 'medium', 'very spicy', 'tangy', 'creamy', 'light', 'budget'];

/** Shown as a sheet over picks, so the diner sees the picks reorder as they tune. */
export function Tune() {
  const { state, setState, toggleTune } = useApp();
  const close = useCloseSheet();
  return (
    <>
      <Heading
        level={2}
        eyebrow="MAKE IT YOURS"
        title={
          <>
            Tune your <i>picks.</i>
          </>
        }
        sub="Pick one spice level and any flavours. Your picks reshuffle behind this sheet."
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
        <Primary label="Show my picks" onClick={close} />
        <TextButton label="Clear all" onClick={() => setState((s) => ({ ...s, tune: [] }))} />
      </div>
    </>
  );
}
