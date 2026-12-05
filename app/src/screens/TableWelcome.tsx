import { Icon } from '../components/Icon';
import { Heading, Primary, TextButton } from '../components/ui';
import { restaurant } from '../data/mock';
import { useApp } from '../state/AppContext';

export function TableWelcome() {
  const { go, startNew, setAuthFlow } = useApp();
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
        <p className="fine">No app to download. Just good food.</p>
      </div>
    </>
  );
}
