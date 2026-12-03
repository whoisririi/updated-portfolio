import { Cloud } from './Stickers'

// The flat "scene" behind everything: a dot grid, drifting clouds and two hills with an ink outline.
// The sky color itself comes from the desktop (bg-secondary-100).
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

      <div className="absolute top-[9%] left-[24%] animate-drift motion-reduce:animate-none">
        <Cloud className="w-36 md:w-52" />
      </div>
      <div className="absolute top-[24%] right-[26%] animate-drift motion-reduce:animate-none [animation-delay:-9s] [animation-duration:30s]">
        <Cloud className="w-28 md:w-40" />
      </div>
      <div className="absolute top-[52%] left-[34%] hidden animate-drift motion-reduce:animate-none [animation-delay:-4s] [animation-duration:36s] md:block">
        <Cloud className="w-32" />
      </div>

      <div className="absolute -bottom-[26%] -left-[10%] h-[52%] w-[72%] rounded-full border-3 border-base-dark bg-primary-200" />
      <div className="absolute -right-[14%] -bottom-[32%] h-[58%] w-[76%] rounded-full border-3 border-base-dark bg-primary-300" />
    </div>
  )
}