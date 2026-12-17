import { MARQUEE_ITEMS } from '../data/resume'

function TickerGroup() {
  return (
    <div className="ticker-group">
      {MARQUEE_ITEMS.map((item) => (
        <span className="ticker-item" key={item}>
          <span>{item}</span>
          <span className="ticker-star" aria-hidden="true">
            ✦
          </span>
        </span>
      ))}
    </div>
  )
}

export default function MarqueeBanner() {
  return (
    <div className="ticker-band" aria-label="Core specialties">
      <div className="ticker-track">
        <TickerGroup />
        <TickerGroup />
      </div>
    </div>
  )
}
