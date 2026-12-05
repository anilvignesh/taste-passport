import { Icon } from '../components/Icon';
import { Heading, Primary } from '../components/ui';
import { restaurant } from '../data/mock';
import { useApp } from '../state/AppContext';

export function OrderSent() {
  const { go } = useApp();
  return (
    <>
      <Heading
        eyebrow={`ORDER SENT · TABLE ${restaurant.table}`}
        title={
          <>
            Your order is with the <i>kitchen.</i>
          </>
        }
        sub="Most dishes take 15–25 minutes. Track each one as it gets close."
      />
      <div className="confirmation">
        <Icon name="check" />
      </div>
      <div className="summary">
        <span>Estimated wait</span>
        <strong>15–25 min</strong>
      </div>
      <div className="bottom">
        <Primary label="Track my dishes" onClick={() => go('4.1')} />
      </div>
    </>
  );
}
