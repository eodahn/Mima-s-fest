// Faixa orbital discreta entre seções: uma linha de órbita com planetas em colunas regulares.
// Sobrepõe o respiro (padding) das seções vizinhas, então não acrescenta altura à página.
export function PlanetDivider({ flip = false }: { flip?: boolean }) {
  return (
    <div aria-hidden="true" className="pointer-events-none relative -my-8 overflow-hidden text-galactic/30 sm:-my-10">
      <svg viewBox="0 0 1200 80" preserveAspectRatio="xMidYMid slice" className="mx-auto block h-16 w-full max-w-7xl sm:h-20" style={flip ? { transform: 'scaleX(-1)' } : undefined}>
        <line x1="0" y1="40" x2="1200" y2="40" stroke="currentColor" strokeWidth="1" strokeDasharray="3 9" />
        <circle cx="100" cy="40" r="4" fill="currentColor" />
        <circle cx="260" cy="40" r="9" className="fill-lunar" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="278" cy="28" r="2" fill="currentColor" />
        <circle cx="420" cy="40" r="11" fill="currentColor" />
        <ellipse cx="420" cy="40" rx="23" ry="6" transform="rotate(-18 420 40)" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="600" cy="40" r="16" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 5" />
        <circle cx="600" cy="40" r="6" className="fill-solar" />
        <circle cx="760" cy="40" r="5" className="fill-lunar" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="920" cy="40" r="13" className="fill-lunar" stroke="currentColor" strokeWidth="1.2" />
        <path d="M908 35h24M907 45h26" stroke="currentColor" strokeWidth="1" />
        <circle cx="1080" cy="40" r="3" fill="currentColor" />
        <path d="M190 18h8m-4-4v8M520 62h8m-4-4v8M840 20h8m-4-4v8M1010 60h8m-4-4v8" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    </div>
  )
}
