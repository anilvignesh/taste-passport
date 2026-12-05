import { DishCard, Heading, Primary, UnconfirmedNote } from '../components/ui';
import { menu } from '../data/mock';
import { useApp } from '../state/AppContext';

export function FullMenu() {
  const { go } = useApp();
  return (
    <>
      <Heading
        eyebrow="TODAY AT THE TABLE"
        title={
          <>
            Browse today’s <i>menu.</i>
          </>
        }
        sub="Explore everything on offer. We’ll flag anything that clashes with your passport."
      />
      <UnconfirmedNote />
      {menu.map((d) => (
        <DishCard key={d.id} dish={d} />
      ))}
      <div className="bottom">
        <Primary label="Back to my picks" onClick={() => go('3.1')} />
      </div>
    </>
  );
}
