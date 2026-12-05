import { useState } from 'react';
import { Heading, Primary, TextButton } from '../components/ui';
import { track } from '../lib/analytics';
import { useApp } from '../state/AppContext';

export function Consent() {
  const { source, setSource, setState, go } = useApp();
  const [consented, setConsented] = useState(false);
  const [importing, setImporting] = useState(false);
  const link = () => {
    if (!consented) return;
    setImporting(true);
    window.setTimeout(() => {
      setState((s) => ({ ...s, linked: s.linked.includes(source) ? s.linked : [...s.linked, source] }));
      track('account_linked', { source });
      go('4.2');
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
        <TextButton label="Maybe later" onClick={() => go('2.6')} />
      </div>
    </>
  );
}
