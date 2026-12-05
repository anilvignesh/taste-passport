import { useState } from 'react';
import { Heading, Primary, TextButton } from '../components/ui';
import { newPassport } from '../data/mock';
import { useApp } from '../state/AppContext';

export function HostMode() {
  const { state, setState, go, markStarterStart } = useApp();
  const [name, setName] = useState('');
  const addGuest = () => {
    if (!name.trim()) return;
    const p = newPassport(name.trim());
    setState((s) => ({ ...s, guests: [...s.guests, p], active: p.id }));
    setName('');
    markStarterStart();
    go('2.1');
  };
  return (
    <>
      <Heading
        eyebrow="ONE PHONE, THE WHOLE TABLE"
        title={
          <>
            Add a guest to your <i>table.</i>
          </>
        }
        sub="Build a little passport for each guest, then pick dishes together."
      />
      {state.guests.map((g) => (
        <button
          className={`option profile ${g.id === state.active ? 'selected' : ''}`}
          key={g.id}
          onClick={() => {
            setState((s) => ({ ...s, active: g.id }));
            go('3.1');
          }}
        >
          <span>
            <strong>{g.name}</strong>
            <small>
              {g.diet} · {g.spice}
            </small>
          </span>
          <span>View picks</span>
        </button>
      ))}
      <label htmlFor="guest" className="section-label">
        ADD A GUEST
      </label>
      <input
        id="guest"
        className="input"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="e.g. Mum or Kid 1"
      />
      <Primary label="Add and start their passport" onClick={addGuest} disabled={!name.trim()} />
      <TextButton label="Back to picks" onClick={() => go('3.1')} />
    </>
  );
}
