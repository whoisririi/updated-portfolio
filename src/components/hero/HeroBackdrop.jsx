import { Cloud, Flower } from './Stickers'

export default function HeroBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <svg className="absolute inset-0 size-full text-secondary-300/35">
        <defs>
          <pattern id="hero-dots" width="26" height="26" patternUnits="userSpaceOnUse">
            <circle cx="3" cy="3" r="1.6" fill="currentColor" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hero-dots)" />
      </svg>

      {/* Clouds stay near the top so they never sit behind the text */}
      <div className="absolute top-[9%] left-[24%] animate-drift motion-reduce:animate-none">
        <Cloud className="w-36 md:w-52" />
      </div>
      <div className="absolute top-[24%] right-[26%] animate-drift motion-reduce:animate-none [animation-delay:-9s] [animation-duration:30s]">
        <Cloud className="w-28 md:w-40" />
      </div>

      {/* Grass */}
      <div className="absolute inset-x-0 bottom-0 h-[clamp(10rem,24%,13rem)] border-t-3 border-base-dark bg-primary-200">
        <Flower className="absolute top-2.5 left-[10%] w-7" />
        <Flower className="absolute top-3.5 left-[46%] hidden w-6 md:block" />
        <Flower className="absolute top-2 right-[16%] w-8" />
      </div>

      {/* Road: asphalt with a dashed center line (bottom-21 = 84px, just above the taskbar)
      <div className="absolute inset-x-0 bottom-21 h-10 border-y-3 border-base-dark bg-secondary-400">
        <svg className="size-full text-base-dirty-white">
          <defs>
            <pattern id="road-dashes" width="64" height="34" patternUnits="userSpaceOnUse">
              <rect x="12" y="15" width="34" height="4" rx="2" fill="currentColor" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#road-dashes)" />
        </svg>
      </div> */}
    </div>
  )
}