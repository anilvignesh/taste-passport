import { Heading, Primary, TextButton } from '../components/ui';
import { useApp } from '../state/AppContext';

export function PassportUpdated() {
  const { state, setAuthFlow, go } = useApp();
  return (
    <>
      <Heading
        eyebrow="ANOTHER MEAL, ANOTHER MARK"
        title={
          <>
            Your passport has a new <i>stamp.</i>
          </>
        }
        sub="Tonight’s dishes and ratings are in. Your next picks will use them."
      />
      <div className="confirmation stamp-small">
        TASTED
        <br />
        TODAY
      </div>
      <div className="bottom">
        <Primary label="Explore my taste graph" onClick={() => go('4.6')} />
        {!state.saved && (
          <TextButton
            label="Save my passport"
            onClick={() => {
              setAuthFlow('save');
              go('1.3');
            }}
          />
        )}
      </div>
    </>
  );
}
