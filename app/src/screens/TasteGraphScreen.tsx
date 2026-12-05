import { TasteGraph } from '../components/TasteGraph';
import { Heading, Primary, TextButton } from '../components/ui';
import { useApp } from '../state/AppContext';

export function TasteGraphScreen() {
  const { state, current, setAuthFlow, go } = useApp();
  return (
    <>
      <Heading
        eyebrow="YOUR TASTE PASSPORT"
        title={
          <>
            Your taste, <i>mapped.</i>
          </>
        }
        sub="Your answers, dishes and ratings, and how they connect. Tap a dot to see why it’s there."
      />
      <TasteGraph passport={current} order={state.sentOrder?.items ?? []} rated={state.rated} />
      <div className="bottom">
        {!state.saved && (
          <Primary
            label="Save my passport"
            onClick={() => {
              setAuthFlow('save');
              go('1.3');
            }}
          />
        )}
        <TextButton label="Back to table" onClick={() => go('3.1')} />
      </div>
    </>
  );
}
