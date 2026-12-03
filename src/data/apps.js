import AboutWindow from '../windows/AboutWindow'
import ContactWindow from '../windows/ContactWindow'
import HistoryWindow from '../windows/HistoryWindow'
import OfflineWindow from '../windows/OfflineWindow'
import ProjectsWindow from '../windows/ProjectsWindow'
import SoftwaresWindow from '../windows/SoftwaresWindow'
import WelcomeWindow from '../windows/WelcomeWindow'

// One entry per desktop icon + window. The icons sit in two columns down the left edge,
// leaving the middle of the screen for the hero and the right for the widgets.
//   id          matches the icon file name in src/assets/icons (e.g. about.png)
//   label       text under the desktop icon
//   tooltip     short hint shown when hovering the icon
//   windowTitle text in the window title bar and taskbar
//   tone        color of the placeholder tile when no icon file exists
//   position    where the icon sits on the desktop (any CSS length or percent)
//   centered    open the window in the exact middle of the screen (the welcome window)
//   Content     the component rendered inside the window
const col1 = '1.5%'
const col2 = 'calc(1.5% + 6.5rem)' // one icon width (6rem) plus a gap

export const apps = [
  {
    id: 'welcome',
    label: 'welcome',
    tooltip: 'start here for a quick tour',
    windowTitle: 'welcome',
    tone: 'primary',
    centered: true,
    position: { x: col1, y: '6%' },
    Content: WelcomeWindow,
  },
  {
    id: 'about',
    label: 'about',
    tooltip: 'learn more about ifa',
    windowTitle: 'about.me',
    tone: 'secondary',
    position: { x: col1, y: '26%' },
    Content: AboutWindow,
  },
  {
    id: 'projects',
    label: 'projects',
    tooltip: 'see what she worked on',
    windowTitle: 'projects',
    tone: 'primary',
    position: { x: col1, y: '46%' },
    Content: ProjectsWindow,
  },
  {
    id: 'history',
    label: 'history',
    tooltip: 'walk through her journey so far',
    windowTitle: 'history',
    tone: 'secondary',
    position: { x: col1, y: '66%' },
    Content: HistoryWindow,
  },
  {
    id: 'softwares',
    label: 'softwares',
    tooltip: 'peek at the tools she uses',
    windowTitle: 'softwares',
    tone: 'primary',
    position: { x: col2, y: '6%' },
    Content: SoftwaresWindow,
  },
  {
    id: 'offline',
    label: 'offline',
    tooltip: "what she's into off the clock",
    windowTitle: 'off the clock',
    tone: 'secondary',
    position: { x: col2, y: '26%' },
    Content: OfflineWindow,
  },
  {
    id: 'contact',
    label: 'contact',
    tooltip: 'find where to reach her',
    windowTitle: 'contact',
    tone: 'primary',
    position: { x: col2, y: '46%' },
    Content: ContactWindow,
  },
]