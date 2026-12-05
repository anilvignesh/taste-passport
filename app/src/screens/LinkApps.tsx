import { Heading, Primary, TextButton } from '../components/ui';
import { useApp } from '../state/AppContext';

export function LinkApps() {
  const { state, setSource, go } = useApp();
  return (
    <>
      <Heading
        eyebrow="WHILE YOU WAIT · OPTIONAL"
        title={
          <>
            Link an app, earn a <i>card.</i>
          </>
        }
        sub="Link your food apps for richer picks. Each app earns a scratch card, up to three."
      />
      {['Swiggy', 'Zomato', 'Gmail'].map((x) => (
        <button
          className="option"
          key={x}
          onClick={() => {
            setSource(x);
            go('2.5');
          }}
        >
          <span>{x}</span>
          <span>{state.linked.includes(x) ? 'Linked' : 'Connect'}</span>
        </button>
      ))}
      <div className="bottom">
        {state.linked.length > 0 && (
          <Primary label={`Scratch your cards · ${state.linked.length}`} onClick={() => go('4.2b')} />
        )}
        <TextButton label="Maybe later" onClick={() => go('4.3')} />
      </div>
    </>
  );
}
