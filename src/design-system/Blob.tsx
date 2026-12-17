export function Blob({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" fill="currentColor">
      <path d="M100 12c34 0 62 22 76 52s10 68-14 92-62 36-96 26S18 142 14 104 30 30 62 18c12-4 25-6 38-6z" />
    </svg>
  )
}

export function Sparkle({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M12 0c1 7 5 11 12 12-7 1-11 5-12 12-1-7-5-11-12-12 7-1 11-5 12-12z" />
    </svg>
  )
}

export function Wave({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className={`block h-12 w-full sm:h-20 ${className}`} aria-hidden="true" fill="currentColor">
      <path d="M0 40c120 40 240 40 360 10s240-50 360-30 240 60 360 40 240-50 360-20v60H0z" />
    </svg>
  )
}