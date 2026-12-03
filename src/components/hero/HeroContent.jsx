import { hero } from '../../data/hero'
import { about } from '../../data/about'
import { widgets } from '../../data/widgets'
import WingButton from '../WingButton'
import { Flower, Heart, Sparkle, Star } from './Stickers'

// The huge name is outlined in ink with a flat pink shadow, so it reads clearly on the sky.
// Sizes use cqw (a share of this block's own width), so the name scales with the space it has.
const inkText =
  '[-webkit-text-stroke:0.03em_var(--color-base-dark)] [paint-order:stroke_fill] [text-shadow:0.05em_0.06em_0_var(--color-primary-400)]'

const tagStyles = [
  '-rotate-3 bg-base-dirty-white',
  'rotate-2 bg-primary-100',
  '-rotate-2 bg-secondary-50',
]

// The reading order: small lead-in, then the name, then roles, tags, status and a button.
export default function HeroContent({ onContact, className = '' }) {
  return (
    <div className={`@container relative mx-auto flex w-full max-w-4xl flex-col items-center text-center ${className}`}>
      {/* Floating stickers (wide screens only) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden md:block">
        <Sparkle className="absolute top-[2%] left-[6%] w-9 animate-float motion-reduce:animate-none" />
        <Star className="absolute top-[6%] right-[4%] w-11 animate-float motion-reduce:animate-none [animation-delay:-1s]" />
        <Heart className="absolute top-[44%] -left-1 w-9 animate-float motion-reduce:animate-none [animation-delay:-2s]" />
        <Flower className="absolute top-[52%] -right-2 w-12 animate-float motion-reduce:animate-none [animation-delay:-0.5s]" />
      </div>

      <p className="font-display text-h4 tracking-wide text-secondary-400">{hero.lead}</p>

      <h1 className="font-hero leading-[0.85] font-normal text-base-dirty-white">
        <span className="sr-only">{about.name}</span>
        <span aria-hidden="true" className={`block text-[length:clamp(5rem,34cqw,12rem)] ${inkText}`}>
          {hero.firstName}
        </span>
        <span aria-hidden="true" className={`block text-[length:clamp(2.75rem,17cqw,6rem)] text-primary ${inkText}`}>
          {hero.lastName}
        </span>
      </h1>

      <p className="mt-5 font-display text-body-lg text-base-dark">{hero.roles.join(' · ')}</p>

      <ul className="mt-4 flex flex-wrap justify-center gap-3">
        {widgets.vibes.map((vibe, i) => (
          <li
            key={vibe.label}
            className={`rounded-xl border-2 border-base-dark px-3 py-1 font-display text-caption text-base-dark shadow-[2px_2px_0_var(--color-base-dark)] ${tagStyles[i % tagStyles.length]}`}
          >
            {vibe.label}
          </li>
        ))}
      </ul>

      <p className="mt-4 flex items-center gap-2 font-display text-caption text-base-dark">
        <span aria-hidden="true" className="relative size-2.5 rounded-full bg-primary-400">
          <span className="absolute -inset-1 animate-ring rounded-full border-2 border-primary-400 motion-reduce:animate-none" />
        </span>
        {hero.status}
      </p>

      <div className="pointer-events-auto mt-6">
        <WingButton size="sm" onClick={onContact}>
          {hero.cta}
        </WingButton>
      </div>
    </div>
  )
}