import { Icon } from '../components/Icon';
import { Heading, Primary, TextButton } from '../components/ui';
import { restaurant } from '../data/mock';
import { track } from '../lib/analytics';
import { hasOpenOrder, lastPassport } from '../lib/session';
import { useApp } from '../state/AppContext';

export function TableWelcome() {
  const { go, startNew, setAuthFlow, state, setState, book, restore } = useApp();
  const openOrder = hasOpenOrder(state);
  const saved = lastPassport(book);
  return (
    <>
      <Heading
        eyebrow="A SEAT AT THE TABLE"
        title={
          <>
            Table {restaurant.table}. Find your <i>dish.</i>
          </>
        }
        sub="Tell us how you eat and we’ll find your match on today’s menu."
      />
      <div className="welcome-art">
        <div className="foil-card">
          <span>MADE FOR YOUR TASTE</span>
        </div>
        <div className="passport-art">
          <span className="serif">
            Passport
            <br />
            <i>of taste.</i>
          </span>
          <span className="passport-stamp">
            <Icon name="emblem" />
          </span>
          <span className="mono">A MORE PERSONAL MENU</span>
        </div>
      </div>
      <div className="venue">
        <span className="mono">YOU’RE DINING AT</span>
        <strong>{restaurant.name}</strong>
        <span>
          {restaurant.location} <b>·</b> Table {restaurant.table}
        </span>
      </div>
      <div className="bottom">
        {openOrder ? (
          <>
            <div className="summary">
              <span>Your order is with the kitchen</span>
              <strong>
                {state.sentOrder!.items.length} {state.sentOrder!.items.length === 1 ? 'dish' : 'dishes'}
              </strong>
            </div>
            <Primary label="Back to your table" onClick={() => go('4.1')} />
            <TextButton label="Add someone to this table" onClick={() => go('3.5')} />
          </>
        ) : saved ? (
          <>
            <Primary
              label={saved.name === 'You' ? 'Continue with my passport' : `Continue as ${saved.name}`}
              onClick={() => {
                restore(saved);
                setState((s) => ({ ...s, phone: book.last!.phone }));
                track('passport_reused', { passport: saved.id });
                go('3.1');
              }}
            />
            <TextButton
              label="Start a new passport"
              onClick={() => {
                startNew();
                go('2.1');
              }}
            />
            <TextButton
              label="Log in with another number"
              onClick={() => {
                setAuthFlow('login');
                go('1.3');
              }}
            />
          </>
        ) : (
          <>
            <Primary
              label="Start my passport"
              onClick={() => {
                startNew();
                go('2.1');
              }}
            />
            <TextButton
              label="I already have a passport"
              onClick={() => {
                setAuthFlow('login');
                go('1.3');
              }}
            />
          </>
        )}
        <p className="fine">No app to download. Just good food.</p>
      </div>
    </>
  );
}
