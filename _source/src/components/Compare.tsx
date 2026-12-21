import { useState } from 'react'
import Img from './Img'

export default function Compare() {
  const [split, setSplit] = useState(48)
  return (
    <figure className="comparison wrap">
      <div className="compare-track">
        <Img id="lot-night" alt="Cleared pavement at a service station at night" className="absolute inset-0" />
        <div style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }} className="absolute inset-0">
          <Img id="plow-red" alt="A red plow at work in a snowy lot" className="absolute inset-0" position="40% 70%" />
        </div>
        <div className="compare-labels">
          <span>Plowing</span>
          <span>Cleared lot</span>
        </div>
        <div aria-hidden="true" className="divider" style={{ left: split + '%' }}>
          <span>↔</span>
        </div>
        <input
          aria-label="Compare plowing and cleared pavement"
          aria-valuetext={`${split}% plowing photo`}
          type="range"
          min="0"
          max="100"
          value={split}
          onChange={(e) => setSplit(+e.target.value)}
        />
      </div>
      <figcaption className="mt-3 text-mute">
        Drag to compare two different stops on the route, during plowing and after clearing.
      </figcaption>
    </figure>
  )
}
