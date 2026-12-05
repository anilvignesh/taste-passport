import type { CSSProperties } from 'react';
import { Icon } from '../components/Icon';
import { Heading, Primary, TextButton } from '../components/ui';
import { useApp } from '../state/AppContext';

const TILTS = [-6, 4, -3, 7, -5, 3];

/** Stamps land one by one; the last lands by about 4.5 seconds. */
function stampStyle(i: number, count: number) {
  const gap = count > 1 ? Math.min(1.2, 4 / (count - 1)) : 0;
  return { '--d': `${0.5 + i * gap}s`, '--r': `${TILTS[i % TILTS.length]}deg` } as CSSProperties;
}

export function Reveal() {
  const { current, go } = useApp();
  return (
    <>
      <Heading
        eyebrow="STAMPED TODAY"
        title={
          <>
            Your taste passport is <i>ready.</i>
          </>
        }
        sub="Built from your three answers. Edit anything that looks wrong."
      />
      <div className="reveal">
        <div className="reveal-cover">
          <div className="mono">TASTE PASSPORT</div>
          <div className="seal">
            <Icon name="emblem" />
          </div>
          <div className="serif">
            Every meal
            <br />
            <i>leaves a mark.</i>
          </div>
          <div className="stamps">
            {[...current.tags, 'EST. TODAY'].map((tag, i, all) => (
              <span key={tag} style={stampStyle(i, all.length)}>
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="bottom">
        <Primary label="See my picks" onClick={() => go('3.1')} />
        <TextButton label="Edit my passport" onClick={() => go('2.8')} />
      </div>
    </>
  );
}
