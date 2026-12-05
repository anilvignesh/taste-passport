import { useEffect } from 'react';
import { Heading } from '../components/ui';
import { useApp } from '../state/AppContext';

export function Building() {
  const { go, current } = useApp();
  useEffect(() => {
    const t = window.setTimeout(() => go('2.7'), 1600);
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
      <div className="building-tags" aria-hidden="true">
        {current.tags.map((t, i) => (
          <span key={t} className="chip active" style={{ animationDelay: `${i * 250}ms` }}>
            {t}
          </span>
        ))}
      </div>
      <p className="center muted" role="status">
        Building your passport…
      </p>
    </>
  );
}
