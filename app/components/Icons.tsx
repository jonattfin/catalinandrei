export function HobbyIcon({ type }: { type: "hiking" | "climbing" | "biking" }) {
  if (type === "hiking") {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 20 9.5 9l3.2 6.2L15 12l5 8H4Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="m9.5 9 1.7 3.2M15 12l-1.2 2.5" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    );
  }

  if (type === "climbing") {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M5 20V8m0 3 5-4 4 4 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="5" cy="5" r="2" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="19" cy="4" r="1.5" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    );
  }

  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="5" cy="17" r="3" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="19" cy="17" r="3" stroke="currentColor" strokeWidth="1.5" />
      <path d="m5 17 4-7 4 7h6l-4-7h-3M9 10h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function NavIcon({ type }: { type: "about" | "career" | "foundation" | "outside" }) {
  const paths = {
    about: (
      <>
        <circle cx="12" cy="8" r="3" />
        <path d="M5.5 20c.7-4 3-6 6.5-6s5.8 2 6.5 6" />
      </>
    ),
    career: (
      <>
        <rect x="4" y="7" width="16" height="12" rx="2" />
        <path d="M9 7V5h6v2M4 12h16M10 12v2h4v-2" />
      </>
    ),
    foundation: (
      <>
        <path d="M3 21h18M5 18V9h14v9M8 9V6h8v3M8 13h3v5M13 13h3v5" />
      </>
    ),
    outside: (
      <>
        <path d="m3 19 5-8 3 4 4-7 6 11H3Z" />
        <path d="m8 11 2 2" />
      </>
    ),
  };

  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[type]}
    </svg>
  );
}
