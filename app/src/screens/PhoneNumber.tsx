import { useNavigate } from 'react-router-dom';
import { Heading, Primary, TextButton } from '../components/ui';
import { useApp } from '../state/AppContext';

export function PhoneNumber() {
  const { state, setState, go, authFlow, startNew } = useApp();
  const login = authFlow === 'login';
  const navigate = useNavigate();
  return (
    <>
      <Heading
        eyebrow={login ? 'WELCOME BACK' : 'SAVE YOUR PASSPORT'}
        title={
          login ? (
            <>
              Log in with your <i>number.</i>
            </>
          ) : (
            <>
              Save your passport with your <i>number.</i>
            </>
          )
        }
        sub={
          login
            ? 'We’ll send a code to the number you saved your passport with.'
            : 'Add your number so your passport is ready next time.'
        }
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
          autoComplete="tel-national"
          placeholder="98xxx xxxxx"
          value={state.phone}
          onChange={(e) => setState((s) => ({ ...s, phone: e.target.value.replace(/\D/g, '').slice(0, 10) }))}
        />
      </div>
      <div className="bottom">
        <Primary label="Send code" onClick={() => go('1.4')} disabled={state.phone.length !== 10} />
        {login ? (
          <TextButton
            label="Start a new passport instead"
            onClick={() => {
              startNew();
              go('2.1');
            }}
          />
        ) : (
          <TextButton label="Not now" onClick={() => navigate(-1)} />
        )}
        <p className="fine">Prototype only. No message will be sent.</p>
      </div>
    </>
  );
}
