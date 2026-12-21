import { Counter } from './Blocks'
import { STATS, WHY } from '../data/nsr'

const P = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
/** Line icons drawn for NSR (24px grid, 1.7 stroke), shown inside a snowflake-blue disc. */
export function NsrIcon({ name }: { name: string }) {
  const g = (() => {
    switch (name) {
      case 'home': return <><path d="M3.5 11 12 4l8.5 7" /><path d="M5.5 9.5V20h13V9.5" /><path d="M10 20v-5.5h4V20" /></>
      case 'building': return <><path d="M4 20V6.5L12 3v17" /><path d="M12 9h8v11" /><path d="M3 20h18M7.5 8.5h1.5M7.5 12h1.5M7.5 15.5h1.5M15 12.5h1.5M15 16h1.5" /></>
      case 'crew': return <><circle cx="9" cy="8" r="3" /><path d="M3.5 19.5c.8-3.2 3-5 5.5-5s4.7 1.8 5.5 5" /><circle cx="16.5" cy="9" r="2.4" /><path d="M15.6 14.1c2.4-.4 4.3 1.1 4.9 4.4" /></>
      case 'years': return <><path d="M12 2.8v18.4M4 7.4l16 9.2M4 16.6l16-9.2" /><path d="M9.8 4.3 12 6.2l2.2-1.9M9.8 19.7 12 17.8l2.2 1.9" /></>
      case 'priority': return <><path d="M13 2.5 5 13.5h6l-1 8 8-11h-6l1-8Z" /></>
      case 'clock': return <><circle cx="12" cy="12" r="8.5" /><path d="M12 7v5l3.5 2" /></>
      case 'shield': return <><path d="M12 3 5 5.8v5.4c0 4.5 3 8 7 9.8 4-1.8 7-5.3 7-9.8V5.8L12 3Z" /><path d="m8.8 12 2.2 2.2 4.3-4.4" /></>
      case 'calendar': return <><rect x="3.5" y="5" width="17" height="15.5" rx="2.2" /><path d="M3.5 10h17M8 3v4M16 3v4" /><path d="M12 12.6v5.2M9.7 13.9l4.6 2.6M9.7 16.5l4.6-2.6" strokeWidth="1.4" /></>
      case 'card': return <><rect x="3" y="5.5" width="18" height="13" rx="2.2" /><path d="M3 9.5h18M6.5 14.5h4" /></>
      case 'truck': return <><path d="M2.5 15.5V7.5h10v8M12.5 10h4.5l3 3.2v2.3" /><circle cx="7" cy="17" r="1.8" /><circle cx="16.5" cy="17" r="1.8" /><path d="M8.8 17h5.9M2.5 15.5v1.5h2.7M18.3 17h1.7v-1.5" /></>
      default: return <circle cx="12" cy="12" r="8" />
    }
  })()
  return <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true" {...P}>{g}</svg>
}

/** Four stat tiles with highlighted icons. Values from data/nsr.ts (NSR to confirm). */
export function StatTiles({ className = '' }: { className?: string }) {
  return (
    <dl className={`stats ${className}`}>
      {STATS.map((s) => (
        <div key={s.label} className="stat">
          <dt className="stat-label"><span className="stat-ico"><NsrIcon name={s.icon} /></span>{s.label}</dt>
          <dd className="stat-num"><Counter to={s.value} suffix={s.suffix} /></dd>
        </div>
      ))}
    </dl>
  )
}

/** Why choose National Snow Removal: six reasons from the live site, each with an icon. */
export function WhyChoose() {
  return (
    <section className="why" aria-labelledby="why-h" data-rv>
      <div className="wrap">
        <div className="why-head">
          <h2 id="why-h" className="d2">Why choose National Snow Removal</h2>
          <p className="lede muted">Six reasons homeowners and property managers in Peel Region and the GTA stay with us season after season.</p>
        </div>
        <ul className="why-grid">
          {WHY.map((w) => (
            <li key={w.t} className="why-item">
              <span className="why-ico"><NsrIcon name={w.icon} /></span>
              <h3 className="h3">{w.t}</h3>
              <p>{w.b}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
