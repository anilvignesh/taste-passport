import { Heading, Primary } from '../components/ui';
import { restaurant } from '../data/mock';
import { useApp } from '../state/AppContext';

export function ErrorState({ offline }: { offline: boolean }) {
  const { id, go, goHome } = useApp();
  const sub = offline
    ? 'You appear to be offline. Reconnect to continue.'
    : id === '1.4'
      ? 'That code did not work. Try any six digits in this prototype.'
      : id === '1.1'
        ? 'This table code is not recognised. Ask your server for a fresh QR code.'
        : 'We could not load this screen. Please try again.';
  return (
    <>
      <Heading
        eyebrow="SOMETHING WENT WRONG"
        title={
          <>
            Let’s try <i>again.</i>
          </>
        }
        sub={sub}
      />
      <Primary label="Try again" onClick={() => (id === '1.1' ? goHome() : go(id))} />
    </>
  );
}

export function LoadingState() {
  return (
    <>
      <Heading
        eyebrow="JUST A MOMENT"
        title={
          <>
            Getting tonight’s menu <i>ready.</i>
          </>
        }
        sub={`Loading ${restaurant.name}’s menu for table ${restaurant.table}.`}
      />
      <div className="loader" role="status" aria-label="Loading" />
    </>
  );
}

export function EmptyState() {
  const { go } = useApp();
  return (
    <>
      <Heading
        eyebrow="NOTHING HERE YET"
        title={
          <>
            No menu for <i>tonight.</i>
          </>
        }
        sub="The restaurant hasn’t added tonight’s menu yet. Ask your server to order."
      />
      <Primary label="Back to your picks" onClick={() => go('3.1')} />
    </>
  );
}

export function NotFound() {
  const { goHome } = useApp();
  return (
    <>
      <Heading
        eyebrow="PAGE NOT FOUND"
        title={
          <>
            Let’s get you <i>home.</i>
          </>
        }
      />
      <Primary label="Start again" onClick={goHome} />
    </>
  );
}
