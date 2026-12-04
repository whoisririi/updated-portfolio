import { Children, useRef, useState } from 'react'

// A phone-style home screen: the pages sit side by side and you swipe sideways between them.
// Scroll snapping does the swiping. The dots show the current page, and tapping one jumps to it.
// labels: a short name for each page, used by screen readers.
export default function PhonePager({ children, labels }) {
  const scrollerRef = useRef(null)
  const [page, setPage] = useState(0)
  const pages = Children.toArray(children)

  const handleScroll = (e) => {
    const { scrollLeft, clientWidth } = e.currentTarget
    if (clientWidth) setPage(Math.round(scrollLeft / clientWidth))
  }

  const goTo = (index) => {
    const el = scrollerRef.current
    el.scrollTo?.({ left: index * el.clientWidth, behavior: 'smooth' })
  }

  // bottom-36 leaves room for the road and the taskbar below the dots
  return (
    <div className="absolute inset-x-0 top-0 bottom-36 flex flex-col">
      <div
        ref={scrollerRef}
        onScroll={handleScroll}
        className="flex min-h-0 flex-1 snap-x snap-mandatory overflow-x-auto overflow-y-hidden overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {pages.map((content, i) => (
          <div
            key={i}
            role="group"
            aria-roledescription="page"
            aria-label={`${labels[i]}, page ${i + 1} of ${pages.length}`}
            className="flex w-full flex-none snap-center flex-col overflow-y-auto px-4 pt-4 pb-2"
          >
            {content}
          </div>
        ))}
      </div>

      <div className="flex justify-center gap-1 py-1">
        {pages.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Go to ${labels[i]}`}
            aria-current={i === page}
            onClick={() => goTo(i)}
            className="grid size-6 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-base-dark"
          >
            <span
              className={`block size-2.5 rounded-full border-2 border-base-dark transition-colors motion-reduce:transition-none ${i === page ? 'bg-base-dark' : 'bg-base-dirty-white'}`}
            />
          </button>
        ))}
      </div>
    </div>
  )
}