import { Heading, Primary, TextButton } from '../components/ui';
import { useApp } from '../state/AppContext';

export function LinkOffer() {
  const { go } = useApp();
  return (
    <>
      <Heading
        eyebrow="OPTIONAL · PHASE 2"
        title={
          <>
            Link an account <i>now?</i>
          </>
        }
        sub="Link an account to enrich your passport. You can always do this later."
      />
      <Primary label="Explore connections" onClick={() => go('2.5?from=2.4')} />
      <TextButton label="Later" onClick={() => go('2.6')} />
    </>
  );
}
