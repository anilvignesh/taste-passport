import { LiveTracker } from '../components/LiveTracker';
import { Heading, Primary, TextButton } from '../components/ui';
import { ENABLE_ACCOUNT_LINKING } from '../config';
import { useApp } from '../state/AppContext';

export function Tracker() {
  const { state, go } = useApp();
  return (
    <>
      <Heading
        eyebrow="FROM KITCHEN TO TABLE"
        title={
          <>
            Your dishes are being <i>prepared.</i>
          </>
        }
        sub="The dish at the top is ready first."
      />
      <LiveTracker order={state.sentOrder} />
      <div className="bottom">
        {ENABLE_ACCOUNT_LINKING ? (
          <>
            <Primary label="Make my passport smarter" onClick={() => go('4.2')} />
            <TextButton label="Continue to pay" onClick={() => go('4.3')} />
          </>
        ) : (
          <Primary label="Continue to pay" onClick={() => go('4.3')} />
        )}
      </div>
    </>
  );
}
