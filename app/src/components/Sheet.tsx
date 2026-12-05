import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { Icon } from './Icon';

/** Bottom sheet over the current screen. Closes on the scrim, the close button or Escape. */
export function Sheet({ label, onClose, children }: { label: string; onClose: () => void; children: ReactNode }) {
  const panel = useRef<HTMLDivElement>(null);
  const [closing, setClosing] = useState(false);
  const close = () => {
    if (closing) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setClosing(true);
    window.setTimeout(onClose, reduce ? 0 : 200);
  };
  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <>
      <div className={`sheet-scrim ${closing ? 'closing' : ''}`} onClick={close} aria-hidden="true" />
      <div
        ref={panel}
        className={`sheet ${closing ? 'closing' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label={label}
      >
        <div className="sheet-grip" aria-hidden="true" />
        <button className="sheet-close" onClick={close} aria-label="Close">
          <Icon name="close" />
        </button>
        <SheetContext close={close}>{children}</SheetContext>
      </div>
    </>
  );
}

const CloseContext = createContext<() => void>(() => {});
function SheetContext({ close, children }: { close: () => void; children: ReactNode }) {
  return <CloseContext.Provider value={close}>{children}</CloseContext.Provider>;
}
/** Close the sheet this component sits in, with its exit motion. */
export const useCloseSheet = () => useContext(CloseContext);
