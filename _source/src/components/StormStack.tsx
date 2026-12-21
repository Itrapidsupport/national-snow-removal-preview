import { useState } from 'react'
import Img from './Img'

const STAGES = [
  {
    time: '21:40',
    title: 'The forecast turns',
    body: 'We watch the forecast all winter. When snow is on the way, salt goes down on commercial lots and walkways before the first flake so ice cannot bond to the pavement.',
    img: 'salter',
    pos: '50% 60%',
    alt: 'A National Snow Removal salt spreader treating a paved walkway',
  },
  {
    time: '00:15',
    title: 'Crews go out',
    body: 'Crews are on standby all season. Dispatch sends trucks out as the snow builds, and our GPS-tracked equipment is routed and monitored in real time.',
    img: 'hero-night',
    pos: '60% 60%',
    alt: 'A National Snow Removal pickup with amber beacons on at night',
  },
  {
    time: '03:30',
    title: 'Plow, push, salt',
    body: 'Lots, drive lanes and loading zones get plowed. Driveways, walkways, stairs and entrances get cleared, by machine or by hand where cars are parked tight. Then everything gets salted.',
    img: 'plow-red',
    pos: '50% 55%',
    alt: 'A red Western Wide-Out plow blade on a pickup in a snowy lot at night',
  },
  {
    time: '06:45',
    title: 'On the record',
    body: 'Every visit is logged in Snow Log, the system our crews sign into, with the crew, the time and photos of the finished site. Property managers can see what was done and when.',
    img: 'lot-night',
    pos: '50% 50%',
    alt: 'A cleared and salted commercial parking lot at night',
  },
]

// An illustrative shift, not a promised service time. Main checkpoints and work taken from v3.
const SHIFT = [
  ['21:40', 0, 'The forecast turns'],
  [
    '22:00',
    0,
    'Get ahead of the ice',
    'The crew treats the commercial lot before snowfall. Salt helps keep the first layer of snow from freezing to the pavement.',
  ],
  [
    '23:00',
    0,
    'Treat the walkways',
    'At the entrances, the crew treats the paths people use between the parking lot and the building.',
  ],
  ['00:15', 1, 'Crews go out'],
  ['01:00', 1, 'Follow the trucks', 'Dispatch follows the trucks by GPS as they move between properties on the route.'],
  [
    '02:00',
    2,
    'Open the drive lanes',
    'The plow pushes snow out of the drive lanes and loading zones so vehicles can get through.',
  ],
  ['03:30', 2, 'Plow, push, salt'],
  [
    '04:00',
    2,
    'Clear the entrances',
    'Sidewalk machines take the longer paths. Where a machine cannot fit, crews shovel the steps and walkways by hand.',
  ],
  [
    '05:00',
    2,
    'Treat the pavement',
    'Once the lot and walkways are clear, crews spread salt to help keep ice from forming on the exposed pavement.',
  ],
  ['06:45', 3, 'On the record'],
] as const
export default function StormStack({ n }: { n: string }) {
  const [i, set] = useState(0)
  const [clock, stage, title, body] = SHIFT[i],
    s = STAGES[stage]
  return (
    <section id="storm-night" className="night storm" aria-labelledby="storm-h">
      <div className="wrap grid12 items-end gap-y-6 pt-20 pb-12 md:pt-28 md:pb-16" data-rv>
        <div className="col-span-12 lg:col-span-8">
          <p className="idx">
            <span>{n}</span>A night on the route
          </p>
          <h2 id="storm-h" className="d2 mt-8">
            One storm, start to finish
          </h2>
        </div>
        <p className="lede col-span-12 text-white/80 lg:col-span-4">
          Slide through an example night shift on a commercial route. The timing depends on the storm.
        </p>
      </div>
      <div className="shift">
        <Img
          key={stage}
          id={s.img}
          alt={s.alt}
          sizes="100vw"
          position={s.pos}
          className="absolute inset-0 h-full w-full"
        />
        <div className="storm-scrim" aria-hidden="true" />
        <div className="wrap relative">
          <div className="grid12 items-end gap-y-6">
            <div className="col-span-12 md:col-span-7" aria-live="polite" aria-atomic="true">
              <p className="storm-clock">{clock}</p>
              <h3 className="d3 mt-3">{title}</h3>
              <p className="mt-4 max-w-[49ch] text-white/95 shift-copy">{body || s.body}</p>
            </div>
            <div
              className="col-span-12 md:col-span-4 md:col-start-9 checkpoints"
              role="group"
              aria-label="Jump to a stage"
            >
              {STAGES.map((x, j) => (
                <button
                  key={x.time}
                  aria-pressed={j === stage}
                  onClick={() => set(SHIFT.findIndex(([time]) => time === x.time))}
                >
                  <span>{x.time}</span> <span>{x.title}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="scrubber">
            <button aria-label="Previous hour" disabled={!i} onClick={() => set(i - 1)}>
              ←
            </button>
            <input
              type="range"
              aria-label="Time on the night shift"
              min="0"
              max={SHIFT.length - 1}
              value={i}
              aria-valuetext={`${clock} · ${title}`}
              onChange={(e) => set(+e.target.value)}
            />
            <button aria-label="Next hour" disabled={i === SHIFT.length - 1} onClick={() => set(i + 1)}>
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
