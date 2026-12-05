import { Icon } from '../components/Icon';
import { Heading, Primary, TextButton } from '../components/ui';
import { useApp } from '../state/AppContext';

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
            {current.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
            <span>EST. TODAY</span>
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
