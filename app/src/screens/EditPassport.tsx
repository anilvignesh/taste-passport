import { Icon } from '../components/Icon';
import { Heading, Options, Primary, SectionLabel } from '../components/ui';
import { ALLERGIES } from '../data/mock';
import { ruleTags, spiceTag } from '../lib/tags';
import { useApp } from '../state/AppContext';

export function EditPassport() {
  const { current, updateGuest, toggleAllergy, go } = useApp();
  const rules = ruleTags(current);
  const tasteTags = current.tags.filter((t) => !rules.includes(t));
  const removeTag = (t: string) =>
    t === spiceTag(current) ? updateGuest({ spice: '' }) : updateGuest({ tags: current.tags.filter((x) => x !== t) });
  return (
    <>
      <Heading
        eyebrow="MAKE IT YOURS"
        title={
          <>
            Edit your taste <i>passport.</i>
          </>
        }
        sub="Remove a taste tag or add an allergy before exploring."
      />
      <SectionLabel>YOUR TASTE TAGS</SectionLabel>
      <div className="chips">
        {tasteTags.length ? (
          tasteTags.map((t) => (
            <button className="chip active" key={t} aria-label={`Remove ${t}`} onClick={() => removeTag(t)}>
              {t} <Icon name="close" />
            </button>
          ))
        ) : (
          <p className="muted">No taste tags yet.</p>
        )}
      </div>
      {rules.length > 0 && (
        <>
          <SectionLabel>ALWAYS ON</SectionLabel>
          <div className="chips">
            {rules.map((t) => (
              <span className="chip" key={t}>
                {t}
              </span>
            ))}
          </div>
          <p className="muted">Your diet and allergies always filter the menu. Change allergies below.</p>
        </>
      )}
      <SectionLabel>ALLERGIES</SectionLabel>
      <Options items={ALLERGIES} selected={current.allergies} onClick={toggleAllergy} />
      <div className="bottom">
        <Primary label="See my picks" onClick={() => go('3.1')} />
      </div>
    </>
  );
}
