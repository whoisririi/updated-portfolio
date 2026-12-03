import ifaIcon from '../assets/ifa-icon.png'
import WingButton from '../components/WingButton'
import { welcome } from '../data/welcome'
import { icons } from '../lib/assets'

const tones = { primary: 'bg-primary', secondary: 'bg-secondary' }

// The window that pops open when the site loads: what is here, and a way into each part.
// Wide window: a framed picture on the left. Narrow window (phone): just the text.
export default function WelcomeWindow({ openApp, closeApp }) {
  const startTour = () => {
    openApp('projects')
    closeApp('welcome')
  }

  return (
    <div className="@container grid gap-5">
      <div className="grid gap-5 @md:grid-cols-[12rem_minmax(0,1fr)]">
        <div aria-hidden="true" className="hidden place-items-center rounded-xl border-3 border-base-dark bg-secondary-100 p-4 @md:grid">
          <img src={ifaIcon} alt="" draggable={false} className="w-32 object-contain" />
        </div>

        <div className="grid content-start gap-4">
          <div>
            <h3 className="font-hero text-h2 font-normal! text-base-dark">{welcome.title}</h3>
            <p className="mt-1">{welcome.subtitle}</p>
          </div>

          <ul className="grid gap-1">
            {welcome.items.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => openApp(item.id)}
                  className="flex w-full items-center gap-3 rounded-xl p-2 text-left transition-colors hover:bg-primary-50 focus-visible:outline-2 focus-visible:outline-base-dark motion-reduce:transition-none"
                >
                  {icons[item.id] ? (
                    <img src={icons[item.id]} alt="" draggable={false} className="size-10 flex-none object-contain" />
                  ) : (
                    <span
                      aria-hidden="true"
                      className={`grid size-10 flex-none place-items-center rounded-xl border-2 border-base-dark font-display text-h4 text-base-dark ${tones[item.tone]}`}
                    >
                      {item.label[0]}
                    </span>
                  )}
                  <span>
                    <span className="block font-semibold text-base-dark">{item.label}</span>
                    <span className="block text-caption">{item.text}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>

          <p className="text-caption">{welcome.hint}</p>
        </div>
      </div>

      {/* px-4 leaves room for the wings */}
      <div className="flex flex-wrap justify-between gap-x-8 gap-y-3 px-4 pb-1">
        <WingButton size="fluid" tone="secondary" onClick={() => closeApp('welcome')}>
          {welcome.exploreLabel}
        </WingButton>
        <WingButton size="fluid" onClick={startTour}>
          {welcome.startLabel}
        </WingButton>
      </div>
    </div>
  )
}