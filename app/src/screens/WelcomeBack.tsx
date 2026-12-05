import { Icon } from '../components/Icon';
import { Heading, TextButton } from '../components/ui';
import { passports } from '../data/mock';
import { track } from '../lib/analytics';
import { useApp } from '../state/AppContext';

export function WelcomeBack() {
  const { go, restore, startNew } = useApp();
  return (
    <>
      <Heading
        eyebrow="LOGGED IN"
        title={
          <>
            Your saved <i>passports.</i>
          </>
        }
        sub="Pick yours to bring your taste back to the table. These are demo passports in this prototype."
      />
      {passports.map((p) => (
        <button
          className="option profile"
          key={p.id}
          onClick={() => {
            restore(p);
            track('passport_reused', { passport: p.id });
            go('3.1');
          }}
        >
          <span>
            <strong>{p.name}</strong>
            <small>
              {p.diet} · {p.spice}
            </small>
          </span>
          <span>
            <Icon name="arrow" />
          </span>
        </button>
      ))}
      <TextButton
        label="Start a new passport"
        onClick={() => {
          startNew();
          go('2.1');
        }}
      />
    </>
  );
}
