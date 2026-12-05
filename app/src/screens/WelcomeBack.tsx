import { Icon } from '../components/Icon';
import { Heading, TextButton } from '../components/ui';
import { passports } from '../data/mock';
import { track } from '../lib/analytics';
import { passportsFor } from '../lib/session';
import { useApp } from '../state/AppContext';

export function WelcomeBack() {
  const { go, restore, startNew, book, state } = useApp();
  const mine = passportsFor(book, state.phone);
  const list = [...mine.map((p) => ({ p, demo: false })), ...passports.map((p) => ({ p, demo: true }))];
  return (
    <>
      <Heading
        eyebrow="LOGGED IN"
        title={
          <>
            Your saved <i>passports.</i>
          </>
        }
        sub={
          mine.length
            ? 'Pick yours to bring your taste back to the table.'
            : 'No passport is saved with this number on this phone yet. Try a demo passport or start a new one.'
        }
      />
      {list.map(({ p, demo }) => (
        <button
          className="option profile"
          key={`${demo}-${p.id}`}
          onClick={() => {
            restore(p);
            track('passport_reused', { passport: p.id });
            go('3.1');
          }}
        >
          <span>
            <strong>{p.name === 'You' ? 'Your passport' : p.name}</strong>
            <small>
              {demo ? 'Demo · ' : ''}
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
