import { useEffect, useState } from 'react';
import { Heading, Primary } from '../components/ui';
import { track } from '../lib/analytics';
import { useApp } from '../state/AppContext';

export function OtpCode() {
  const { setState, go, saveFlow } = useApp();
  const [otp, setOtp] = useState('');
  const [error, setError] = useState(false);
  const [timer, setTimer] = useState(30);
  useEffect(() => {
    if (timer <= 0) return;
    const t = window.setTimeout(() => setTimer(timer - 1), 1000);
    return () => clearTimeout(t);
  }, [timer]);
  return (
    <>
      <Heading
        eyebrow="ONE LAST STEP"
        title={
          <>
            Enter your six-digit <i>code.</i>
          </>
        }
        sub="Enter the 6-digit code. Any six digits work for this prototype."
      />
      <label className="section-label" htmlFor="otp">
        VERIFICATION CODE
      </label>
      <input
        id="otp"
        className="input"
        inputMode="numeric"
        autoComplete="one-time-code"
        maxLength={6}
        value={otp}
        onChange={(e) => {
          setOtp(e.target.value.replace(/\D/g, ''));
          setError(false);
        }}
        placeholder="000000"
      />
      {error && <p className="warning">Enter all 6 digits to continue.</p>}
      <button className="text-button" disabled={timer > 0} onClick={() => setTimer(30)}>
        {timer > 0 ? `Resend code in ${timer}s` : 'Resend code'}
      </button>
      <div className="bottom">
        <Primary
          label="Verify and save"
          onClick={() => {
            if (otp.length !== 6) {
              setError(true);
              return;
            }
            setState((s) => ({ ...s, saved: true }));
            track('passport_saved');
            go(saveFlow ? '4.5' : '2.1');
          }}
        />
      </div>
    </>
  );
}
