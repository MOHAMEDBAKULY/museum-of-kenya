import { MUSEUM } from '../data/sources'
import { ROOMS } from '../data/rooms'
import { useTour } from '../store'

const btnMotion =
  'transition-[transform,background-color] duration-150 ease-out active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bone motion-reduce:transition-none motion-reduce:active:scale-100'

export function Intro() {
  const goTo = useTour((s) => s.goTo)
  const setPhase = useTour((s) => s.setPhase)
  return (
    <div className="pointer-events-none fixed inset-0 z-20 overflow-y-auto scrollbar-thin touch-pan-y bg-gradient-to-t from-ink/90 via-ink/20 to-ink/50">
      <div className="flex min-h-full flex-col justify-between gap-6 p-5 sm:p-10">
        <header className="rise pointer-events-auto flex items-center justify-between">
          <div className="eyebrow text-bone-2">Nairobi · Museum Hill</div>
          <div className="eyebrow hidden text-bone-2 sm:block">{ROOMS.length} spaces · one walk</div>
        </header>

        <div className="pointer-events-auto max-w-3xl">
          <p className="eyebrow rise mb-4 text-rust" style={{ animationDelay: '40ms' }}>
            {MUSEUM.swahili}
          </p>
          <h1
            className="rise font-serif text-[clamp(2.75rem,12vw,7rem)] leading-[0.86] tracking-tight text-bone sm:text-[clamp(3.5rem,8vw,7rem)]"
            style={{ animationDelay: '80ms' }}
          >
            Nairobi National
            <br />
            <em className="text-bone-2">Museum</em>
          </h1>
          <p className="rise mt-6 max-w-xl text-[15px] leading-relaxed text-bone/80 sm:text-base" style={{ animationDelay: '120ms' }}>
            One continuous walk through Kenya&rsquo;s nature, culture and history. Cross the forecourt, stand beneath the calabashes in the Hall of Kenya, meet Turkana Boy, and end in the gardens by the Snake Park.
          </p>
          <div className="rise mt-8 flex flex-wrap gap-3" style={{ animationDelay: '160ms' }}>
            <button
              type="button"
              onClick={() => goTo('forecourt')}
              className={`rounded-full bg-bone px-7 py-3.5 text-sm font-medium text-ink hover:bg-white ${btnMotion}`}
            >
              Begin the walk
            </button>
            <button
              type="button"
              onClick={() => setPhase('map')}
              className={`glass rounded-full px-7 py-3.5 text-sm text-bone hover:bg-white/10 ${btnMotion}`}
            >
              Open the museum map
            </button>
          </div>
        </div>

        <footer className="rise pointer-events-auto grid gap-3 border-t border-bone/10 pt-4 text-[12px] text-bone-2/80 sm:grid-cols-3" style={{ animationDelay: '180ms' }}>
          <div>
            <div className="eyebrow mb-1 text-muted">Hours</div>
            {MUSEUM.hours}
          </div>
          <div>
            <div className="eyebrow mb-1 text-muted">Where</div>
            {MUSEUM.address}
          </div>
          <div className="hidden sm:block">
            <div className="eyebrow mb-1 text-muted">Visitors say</div>
            {MUSEUM.rating}
          </div>
        </footer>
      </div>
    </div>
  )
}
