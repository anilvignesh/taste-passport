import { Heading, Primary, TextButton } from '../components/ui';
import { useApp } from '../state/AppContext';

export function PhoneNumber() {
  const { state, setState, go, saveFlow } = useApp();
  return (
    <>
      <Heading
        eyebrow="SAVE YOUR PASSPORT"
        title={
          <>
            Save your passport with your <i>number.</i>
          </>
        }
        sub="Add your number so your passport is ready next time."
      />
      <label htmlFor="phone" className="section-label">
        MOBILE NUMBER
      </label>
      <div className="input-row">
        <span>+91</span>
        <input
          id="phone"
          type="tel"
          inputMode="numeric"
          placeholder="98xxx xxxxx"
          value={state.phone}
          onChange={(e) => setState((s) => ({ ...s, phone: e.target.value.replace(/\D/g, '').slice(0, 10) }))}
        />
      </div>
      <div className="bottom">
        <Primary label="Send code" onClick={() => go('1.4')} disabled={state.phone.length !== 10} />
        <TextButton label="Not now" onClick={() => go(saveFlow ? '4.5' : '2.1')} />
        <p className="fine">Prototype only. No message will be sent.</p>
      </div>
    </>
  );
}
