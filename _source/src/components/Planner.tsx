import { useState } from 'react'
import { LOCATIONS } from '../lib/weather'
import { Idx } from './Blocks'
import { L } from './Lines'
import A from './A'

export const types = ['Residential', 'Commercial', 'Industrial', 'Condominium or apartment']
export const frequency = ['One visit', 'As needed', 'Every snowfall']
export const towns = [...LOCATIONS.map((c) => c.name), 'Other GTA']
export function sizeLabel(type: string, size: number) {
  return type === 'Residential'
    ? `${size}${size === 10 ? '+' : ''} ${size === 1 ? 'car' : 'cars'}`
    : `${(size * 1000).toLocaleString('en-CA')}${size === 100 ? '+' : ''} sq ft`
}
const service = [
  'Snow removal and salting',
  'Snow removal only',
  'Ice management only',
  'Snow relocation or hauling',
  'Not sure yet',
]
export { service }
export default function Planner() {
  const [kind, setKind] = useState(0),
    [size, setSize] = useState(2),
    [freq, setFreq] = useState(2),
    [city, setCity] = useState(towns[0])
  const type = types[kind],
    residential = kind === 0
  const selection = new URLSearchParams({
    city,
    type,
    size: String(size),
    frequency: frequency[freq],
    service: service[0],
  })
  return (
    <section id="plan" className="planner night" data-rv>
      <div className="wrap grid12 gap-y-10">
        <div className="col-span-12 lg:col-span-5">
          <Idx n="06">Free estimate</Idx>
          <h2 className="d2 mt-6">
            <L>What needs clearing?</L>
          </h2>
          <p className="lede mt-6 text-white/80">
            Give us a rough size and tell us how often you need a crew. We’ll confirm the scope and price for your
            property.
          </p>
        </div>
        <div className="col-span-12 lg:col-span-6 lg:col-start-7">
          <div className="plan-row">
            <label htmlFor="kind">Property type</label>
            <output htmlFor="kind">{type}</output>
          </div>
          <input
            id="kind"
            type="range"
            min="0"
            max={types.length - 1}
            value={kind}
            aria-valuetext={type}
            onChange={(e) => {
              const k = Number(e.target.value)
              setKind(k)
              if ((k === 0) !== residential) setSize(k === 0 ? 2 : 15)
              if (!k && !towns.slice(0, 3).includes(city)) setCity(towns[0])
            }}
          />
          <div className="plan-row">
            <label htmlFor="size">{residential ? 'Driveway capacity' : 'Area to clear'}</label>
            <output htmlFor="size">{sizeLabel(type, size)}</output>
          </div>
          <input
            id="size"
            type="range"
            min="1"
            max={residential ? 10 : 100}
            value={size}
            aria-valuetext={sizeLabel(type, size)}
            onChange={(e) => setSize(Number(e.target.value))}
          />
          <div className="plan-row">
            <label htmlFor="freq">Requested visits</label>
            <output htmlFor="freq">{frequency[freq]}</output>
          </div>
          <input
            id="freq"
            type="range"
            min="0"
            max="2"
            value={freq}
            aria-valuetext={frequency[freq]}
            onChange={(e) => setFreq(Number(e.target.value))}
          />
          <div className="plan-row">
            <label htmlFor="plan-city">City</label>
            <select value={city} onChange={(e) => setCity(e.target.value)} id="plan-city">
              {(residential ? towns.slice(0, 3) : towns).map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
          </div>
          <p className="mt-7 mb-5 text-white/85" aria-live="polite">
            {freq === 2 ? 'Seasonal service' : frequency[freq] + ' · subject to availability'} in {city}.{' '}
            {residential ? 'Driveway, walkways and steps' : 'Parking areas, entrances and walkways'}. Add any special
            instructions on the next screen.
          </p>
          <A className="btn" to={`/request-a-quote/?${selection}#quote-form`}>
            Continue to my quote
          </A>
        </div>
      </div>
    </section>
  )
}
