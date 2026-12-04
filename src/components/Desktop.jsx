import { useCallback, useEffect, useRef, useState } from 'react'
import { apps } from '../data/apps'
import { COMPACT_QUERY } from '../lib/breakpoints'
import { getInitialPosition } from '../lib/windowLayout'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { useWindowManager } from '../hooks/useWindowManager'
import DesktopIcon from './DesktopIcon'
import HeroBackdrop from './hero/HeroBackdrop'
import HeroContent from './hero/HeroContent'
import PhonePager from './PhonePager'
import Taskbar from './Taskbar'
import WelcomeBar from './widgets/WelcomeBar'
import Widgets from './widgets/Widgets'
import Window from './Window'

// isReady turns true when the loading screen leaves; the welcome window then pops open.
export default function Desktop({ isReady }) {
  const desktopRef = useRef(null)
  const [selectedId, setSelectedId] = useState(null)
  const isCompact = useMediaQuery(COMPACT_QUERY)
  const manager = useWindowManager(apps)
  const { windows, open } = manager

  const openApp = useCallback(
    (id) => {
      const bounds = desktopRef.current.getBoundingClientRect()
      const index = apps.findIndex((a) => a.id === id)
      open(id, getInitialPosition(index, bounds, apps[index].centered))
    },
    [open],
  )
  const openContact = useCallback(() => openApp('contact'), [openApp])

  const icons = apps.map((app) => (
    <DesktopIcon
      key={app.id}
      app={app}
      isSelected={selectedId === app.id}
      isCompact={isCompact}
      onSelect={setSelectedId}
      onOpen={openApp}
    />
  ))

  // Greet the visitor: half a second after the loading screen is gone, open the welcome window.
  useEffect(() => {
    if (!isReady) return
    const timer = setTimeout(() => openApp('welcome'), 500)
    return () => clearTimeout(timer)
  }, [isReady, openApp])

  return (
    <main
      ref={desktopRef}
      onClick={(e) => e.target === e.currentTarget && setSelectedId(null)}
      className="relative h-dvh w-full overflow-hidden bg-secondary-100"
    >
      <HeroBackdrop />

      {/* Wide screens: the hero sits in the middle, between the icons and the widgets. */}
      {!isCompact && (
        <section
          aria-label="Introduction"
          className="pointer-events-none absolute inset-0 z-0 grid place-items-center px-4 pt-6 pb-28 md:pl-56 lg:[@media(min-height:44rem)]:pr-80"
        >
          <HeroContent onContact={openContact} />
        </section>
      )}

      <Widgets />

      {/* Wide screens: icons sit where apps.js puts them. Phones: two swipeable pages, like a home screen. */}
      {isCompact ? (
        <PhonePager labels={['intro', 'apps']}>
          <div className="my-auto grid justify-items-center gap-5">
            <HeroContent onContact={openContact} />
            <p className="font-display text-caption text-secondary-400">swipe for the apps →</p>
          </div>
          <div className="grid grid-cols-3 content-start justify-items-center gap-y-6 sm:grid-cols-4">
            <WelcomeBar />
            {icons}
          </div>
        </PhonePager>
      ) : (
        icons
      )}

      {apps.map((app) => {
        const w = windows[app.id]
        return (
          <Window
            key={app.id}
            id={app.id}
            title={app.windowTitle}
            isVisible={w.isOpen && !w.isMinimized}
            isCompact={isCompact}
            x={w.x}
            y={w.y}
            z={w.z}
            onFocus={manager.focus}
            onMinimize={manager.minimize}
            onClose={manager.close}
            onMove={manager.move}
          >
            <app.Content title={app.windowTitle} isOpen={w.isOpen} openApp={openApp} closeApp={manager.close} />
          </Window>
        )
      })}

      <Taskbar apps={apps} windows={windows} onToggle={manager.toggle} onShowDesktop={manager.minimizeAll} />
    </main>
  )
}