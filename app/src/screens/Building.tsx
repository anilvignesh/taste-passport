import { useEffect } from 'react';
import { Heading } from '../components/ui';
import { useApp } from '../state/AppContext';

export function Building() {
  const { go } = useApp();
  useEffect(() => {
    const t = window.setTimeout(() => go('2.7'), 1100);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <>
      <Heading
        eyebrow="MADE JUST FOR YOU"
        title={
          <>
            Building your taste <i>passport.</i>
          </>
        }
        sub="Turning your three answers into tags and filters for tonight’s menu."
      />
      <div className="loader" role="status" aria-label="Building your passport" />
      <p className="center muted">Building your passport…</p>
    </>
  );
}
