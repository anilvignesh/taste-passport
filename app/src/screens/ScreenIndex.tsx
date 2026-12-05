import { Link } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { Heading } from '../components/ui';
import { SCREENS } from '.';

const STATE_LINKS: [string, string][] = [
  ['/screen/1.3?mode=login', 'Log in with phone number'],
  ['/screen/3.1?state=loading', 'Loading state'],
  ['/screen/3.1?state=empty', 'Empty state'],
  ['/screen/3.1?state=error', 'Error state'],
  ['/screen/3.1?state=offline', 'Offline state'],
  ['/t/invalid/12', 'Bad QR code'],
  ['/screen/1.4?state=error', 'Wrong OTP'],
  ['/screen/3.3?ingredients=unconfirmed', 'Unconfirmed ingredients (stays on until switched back)'],
  ['/screen/3.3?ingredients=confirmed', 'Confirmed ingredients'],
];

export function ScreenIndex() {
  return (
    <>
      <Heading
        eyebrow="THE COMPLETE FLOW"
        title={
          <>
            Screen <i>index.</i>
          </>
        }
        sub="Jump into any screen with demo data."
      />
      <div className="index">
        {SCREENS.map(({ id, title }) => (
          <Link key={id} to={`/screen/${id}`}>
            <span className="mono">{id}</span>
            <span>{title}</span>
            <span>
              <Icon name="arrow" />
            </span>
          </Link>
        ))}
      </div>
      <div className="section-label">OTHER PAGES</div>
      <a className="state-link" href="/signup/index.html">
        Sign-up page
      </a>
      <div className="section-label">STATE PREVIEWS</div>
      {STATE_LINKS.map(([to, label]) => (
        <Link className="state-link" key={to} to={to}>
          {label}
        </Link>
      ))}
    </>
  );
}
