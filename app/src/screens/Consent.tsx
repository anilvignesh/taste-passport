import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Heading, Primary, TextButton } from '../components/ui';
import { track } from '../lib/analytics';
import { useApp } from '../state/AppContext';

export function Consent() {
  const { source, setSource, setState, go } = useApp();
  const [query] = useSearchParams();
  // From the sign-up offer (2.4) we carry on building the passport; from the wait (4.2) we go back there.
  const after = query.get('from') === '2.4' ? '2.6' : '4.2';
  const [consented, setConsented] = useState(false);
  const [importing, setImporting] = useState(false);
  const link = () => {
    if (!consented) return;
    setImporting(true);
    window.setTimeout(() => {
      setState((s) => ({ ...s, linked: s.linked.includes(source) ? s.linked : [...s.linked, source] }));
      track('account_linked', { source });
      go(after);
    }, 900);
  };
  return (
    <>
      <Heading
        eyebrow="YOUR DATA, YOUR CHOICE"
        title={
          <>
            Choose what to <i>share.</i>
          </>
        }
        sub="Choose a source and give permission before importing your past orders."
      />
      <div className="chips">
        {['Swiggy', 'Zomato', 'Gmail'].map((x) => (
          <button
            className={`chip ${source === x ? 'active' : ''}`}
            aria-pressed={source === x}
            onClick={() => setSource(x)}
            key={x}
          >
            {x}
          </button>
        ))}
      </div>
      <label className="consent">
        <input type="checkbox" checked={consented} onChange={(e) => setConsented(e.target.checked)} /> I agree to share{' '}
        {source} order history to improve my passport in this prototype.
      </label>
      {importing && <p role="status">Reading your past orders…</p>}
      <div className="bottom">
        <Primary
          label={importing ? 'Importing…' : 'Agree and import'}
          onClick={link}
          disabled={!consented || importing}
        />
        <TextButton label="Maybe later" onClick={() => go(after)} />
      </div>
    </>
  );
}
