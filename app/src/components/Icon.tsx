export function Icon({ name }: { name: 'arrow' | 'chevron' | 'close' | 'check' | 'back' | 'add' | 'emblem' }) {
  if (name === 'emblem')
    return (
      <svg width="44" height="44" viewBox="0 0 44 44" fill="none" aria-hidden="true">
        <circle cx="22" cy="22" r="20" stroke="currentColor" strokeOpacity=".7" />
        <circle cx="22" cy="22" r="15" stroke="currentColor" strokeOpacity=".35" strokeDasharray="2 3" />
        <path
          d="M17 13v8a3 3 0 006 0v-8M20 13v18M27 13c-2 2-2 7 0 9v9"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  const paths = {
    arrow: 'M4 12h16m-6-6 6 6-6 6',
    chevron: 'm7 10 5 5 5-5',
    close: 'M6 6l12 12M18 6 6 18',
    check: 'm5 12 5 5L19 7',
    back: 'M20 12H4m6-6-6 6 6 6',
    add: 'M12 5v14M5 12h14',
  };
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[name]} />
    </svg>
  );
}
