import Img from './Img'

/**
 * Home: one storm, start to finish. Four full-screen photo panels that pin and get covered by the next one
 * (CSS position: sticky, no JS, no pin-spacer). Every panel sits in normal flow, so there is never an empty
 * stretch of page, on any device, with or without motion. Clock times are an example night (see NOTES-FOR-NK.md).
 */
const STAGES = [
  { time: '21:40', title: 'The forecast turns', body: 'We watch the forecast all winter. When snow is on the way, salt goes down on commercial lots and walkways before the first flake so ice cannot bond to the pavement.', img: 'salter', pos: '50% 60%', alt: 'A National Snow Removal salt spreader treating a paved walkway' },
  { time: '00:15', title: 'Crews go out', body: 'Crews are on standby all season. Dispatch sends trucks out as the snow builds, and our GPS-tracked equipment is routed and monitored in real time.', img: 'hero-night', pos: '60% 60%', alt: 'A National Snow Removal pickup with amber beacons on at night' },
  { time: '03:30', title: 'Plow, push, salt', body: 'Lots, drive lanes and loading zones get plowed. Driveways, walkways, stairs and entrances get cleared, by machine or by hand where cars are parked tight. Then everything gets salted.', img: 'plow-red', pos: '50% 55%', alt: 'A red Western Wide-Out plow blade on a pickup in a snowy lot at night' },
  { time: '06:45', title: 'On the record', body: 'Every visit is logged in Snow Log, the system our crews sign into, with the crew, the time and photos of the finished site. Property managers can see what was done and when.', img: 'lot-night', pos: '50% 50%', alt: 'A cleared and salted commercial parking lot at night' },
]

export default function StormStack({ n = '03' }: { n?: string }) {
  return (
    <section className="night storm" aria-labelledby="storm-h">
      <div className="wrap grid12 items-end gap-y-6 pt-24 pb-14 md:pt-36 md:pb-20" data-rv>
        <div className="col-span-12 lg:col-span-8">
          <p className="idx"><span>{n}</span>A night on the route</p>
          <h2 id="storm-h" className="d2 mt-8">One storm, start to finish</h2>
        </div>
        <p className="lede col-span-12 text-white/75 lg:col-span-4">An example night shift on a commercial route, from the forecast to the finished lot.</p>
      </div>
      <ol className="storm-stack">
        {STAGES.map((s, k) => (
          <li key={s.time} className="storm-panel">
            <Img id={s.img} alt={s.alt} sizes="100vw" position={s.pos} className="absolute inset-0 h-full w-full" />
            <div className="storm-scrim" aria-hidden="true" />
            <div className="wrap relative flex h-full flex-col justify-end pb-10 md:pb-16">
              <div className="grid12 items-end gap-y-6">
                <div className="col-span-12 md:col-span-7 lg:col-span-6">
                  <p className="meta m-0 text-white/75">Stage {k + 1} of {STAGES.length}</p>
                  <p className="storm-clock">{s.time}</p>
                  <h3 className="d3 mt-2">{s.title}</h3>
                  <p className="mt-4 max-w-[48ch] text-[1.0625rem] text-white/90">{s.body}</p>
                </div>
                <ol className="storm-ticks col-span-12 hidden md:col-span-4 md:col-start-9 md:block" aria-hidden="true">
                  {STAGES.map((x, j) => <li key={x.time} className={j === k ? 'on' : j < k ? 'done' : ''}><span>{x.time}</span>{x.title}</li>)}
                </ol>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
