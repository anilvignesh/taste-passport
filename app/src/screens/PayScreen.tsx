import { Pay } from '../components/Pay';
import { useApp } from '../state/AppContext';

export function PayScreen() {
  const { state, go } = useApp();
  return <Pay items={state.sentOrder?.items ?? []} next={() => go('4.4')} />;
}
