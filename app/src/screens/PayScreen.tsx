import { Pay } from '../components/Pay';
import { useApp } from '../state/AppContext';

export function PayScreen() {
  const { state, go, pay } = useApp();
  return (
    <Pay
      items={state.sentOrder?.items ?? []}
      next={() => {
        pay();
        go('4.4');
      }}
    />
  );
}
