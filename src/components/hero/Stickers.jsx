// Little flat stickers with an ink outline. They float around the name.
const common = { strokeWidth: 2, strokeLinejoin: 'round', strokeLinecap: 'round' }

export function Sparkle({ className = '' }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className={className}>
      <path d="M20 2C22 14 26 18 38 20C26 22 22 26 20 38C18 26 14 22 2 20C14 18 18 14 20 2Z" className="fill-base-dirty-white stroke-base-dark" {...common} />
    </svg>
  )
}

export function Star({ className = '' }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className={className}>
      <path d="M20 3l5 11.5 12.5 1.2-9.4 8.4 2.8 12.3L20 29.8 9.1 36.4l2.8-12.3-9.4-8.4L15 14.5z" className="fill-primary-200 stroke-base-dark" {...common} />
    </svg>
  )
}

export function Heart({ className = '' }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className={className}>
      <path d="M20 35S4 25 4 14a8.5 8.5 0 0 1 16-3.5A8.5 8.5 0 0 1 36 14c0 11-16 21-16 21z" className="fill-primary stroke-base-dark" {...common} />
    </svg>
  )
}

export function Flower({ className = '' }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className={className}>
      <g className="fill-base-dirty-white stroke-base-dark" {...common}>
        <circle cx="20" cy="10.5" r="6.5" />
        <circle cx="29.5" cy="17.5" r="6.5" />
        <circle cx="25.8" cy="28.7" r="6.5" />
        <circle cx="14.2" cy="28.7" r="6.5" />
        <circle cx="10.5" cy="17.5" r="6.5" />
      </g>
      <circle cx="20" cy="20" r="4.5" className="fill-primary-300 stroke-base-dark" {...common} />
    </svg>
  )
}

export function Cloud({ className = '' }) {
  return (
    <svg viewBox="0 0 160 80" aria-hidden="true" className={className}>
      <path d="M30 72a22 22 0 0 1-4-43 30 30 0 0 1 56-8 24 24 0 0 1 40 14 20 20 0 0 1 14 37z" className="fill-base-dirty-white stroke-base-dark" strokeWidth="3" strokeLinejoin="round" />
    </svg>
  )
}