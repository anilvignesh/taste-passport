import { Rating } from '../components/Rating';
import { Heading, Primary, TextButton } from '../components/ui';
import { track } from '../lib/analytics';
import { useApp } from '../state/AppContext';

export function RateDishes() {
  const { state, setState, go, learnFromMeal } = useApp();
  const items = state.sentOrder?.items ?? [];
  return (
    <>
      <Heading
        eyebrow="A LITTLE FEEDBACK"
        title={
          <>
            Rate the dishes you <i>tried.</i>
          </>
        }
        sub="Two quick taps per dish help us make your next picks better."
      />
      {items.length ? (
        items.map((item, i) => (
          <Rating
            key={i}
            dish={item.dish}
            onRate={(value) => setState((s) => ({ ...s, rated: { ...s.rated, [`${i}`]: value } }))}
          />
        ))
      ) : (
        <div className="empty">No dishes to rate yet.</div>
      )}
      <div className="bottom">
        <Primary
          label="Update my passport"
          onClick={() => {
            track('dishes_rated', { count: Object.keys(state.rated).length });
            learnFromMeal();
            go('4.5');
          }}
        />
        <TextButton
          label="Skip for now"
          onClick={() => {
            learnFromMeal();
            go('4.5');
          }}
        />
      </div>
    </>
  );
}
