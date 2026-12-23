import { useEffect, useRef, useState } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './CareerLine.css'

// x, y place the station on the 1120-wide drawing; dir is where its skills hang (1 down, -1 up).
const STATIONS = [
  {
    period: '2021', phase: 'Foundation', color: '#8b8680', x: 60, y: 260, dir: 1,
    skills: ['Python, Pandas, NumPy', 'Retail transaction data', 'Mentored 3 interns'],
    description: 'Python Developer at Zappkode. Built data processing and analytics modules for Project Greenbill, a retail billing platform.',
  },
  {
    period: 'Year 1–2', phase: 'Execution', color: 'var(--crimson)', x: 280, y: 228, dir: -1,
    skills: ['BACnet / Modbus', 'Unified data schema', 'Load forecasting'],
    description: 'Unified multi-vendor BMS sensor data (BACnet/Modbus) into a single analytics schema, and built the first energy load forecasting model on top of it.',
  },
  {
    period: 'Year 2–3', phase: 'Ownership', color: 'var(--carmine)', x: 500, y: 196, dir: 1,
    skills: ['Anomaly detection', 'Predictive maintenance', 'Signal vs noise'],
    description: 'Anomaly detection on live sensor streams and predictive maintenance scoring — deciding what counts as "real" versus noise. Colleagues started checking with me before escalating.',
  },
  {
    period: 'Year 3–4', phase: 'Translation', color: 'var(--ember)', x: 720, y: 162, dir: -1,
    skills: ['Control-loop diagnosis', 'Comfort analytics', 'Occupancy analytics'],
    description: 'Diagnosed control-loop inefficiencies for commissioning engineers and built comfort/occupancy analytics for facility managers. People came to me to interpret, not just compute.',
  },
  {
    period: 'Year 4', phase: 'Influence', color: '#6d9ac6', x: 950, y: 128, dir: 1,
    skills: ['Fleet dashboards', 'Dual-audience BI', 'Roadmap decisions'],
    description: 'Strategic fleet dashboards for product and roadmap decisions. Dual-audience BI serving both facility ops and internal stakeholders from one unified data layer.',
  },
]

const STATS = [['8', 'Analytical scopes'], ['100K+', 'Daily records'], ['4 yrs', 'Progression']]

const LINE = STATIONS.slice(1).reduce((d, s, i) => {
  const a = STATIONS[i]
  return `${d}C${a.x + 110} ${a.y} ${s.x - 110} ${s.y} ${s.x} ${s.y}`
}, 'M10 270C40 270 40 260 60 260') + 'C1010 128 1050 108 1110 98'

// Scroll progress at which each station lights up.
const LIT_AT = [0.05, 0.25, 0.45, 0.65, 0.85]

export default function CareerLine() {
  const root = useRef(null)
  const [selected, setSelected] = useState(STATIONS.length - 1)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setProgress(1)
      return
    }
    const trigger = ScrollTrigger.create({
      trigger: root.current,
      start: 'top bottom',
      end: 'top 10%',
      onUpdate: (self) => setProgress(self.progress),
      onRefresh: (self) => setProgress(self.progress),
    })
    return () => trigger.kill()
  }, [])

  const current = STATIONS[selected]

  return (
    <div className="career" ref={root}>
      <div className="career__top">
        <div>
          <span className="career__label">Career progression</span>
          <h3 className="career__title">
            One line, five <span className="serif gradient-text">stations</span>
          </h3>
        </div>
        <dl className="career__stats">
          {STATS.map(([value, label]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd className="serif gradient-text">{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="career__map">
        <svg viewBox="0 40 1120 335" role="group" aria-label="Career timeline">
          <defs>
            <linearGradient id="career-line" gradientUnits="userSpaceOnUse" x1="0" x2="1100">
              {STATIONS.map((s, i) => (
                <stop key={s.phase} offset={[0, 0.25, 0.45, 0.65, 1][i]} style={{ stopColor: s.color }} />
              ))}
            </linearGradient>
          </defs>
          <path className="career__line" d={LINE} pathLength="1" style={{ strokeDashoffset: 1 - progress }} />

          {STATIONS.map((s, i) => (
            <g
              key={s.phase}
              className={`career__station ${progress >= LIT_AT[i] ? 'is-lit' : ''} ${selected === i ? 'is-selected' : ''}`}
              role="button"
              tabIndex="0"
              aria-pressed={selected === i}
              aria-label={`${s.phase}, ${s.period}`}
              onClick={() => setSelected(i)}
              onFocus={() => setSelected(i)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  setSelected(i)
                }
              }}
              style={{ '--station': s.color }}
            >
              <path className="career__branch" d={`M${s.x} ${s.y}v${s.dir * 102}`} />
              {s.skills.map((skill, j) => (
                <g key={skill}>
                  <circle className="career__bullet" cx={s.x} cy={s.y + s.dir * (46 + j * 28)} r="3.5" />
                  <text className="career__skill" x={s.x + 14} y={s.y + s.dir * (46 + j * 28) + 5}>{skill}</text>
                </g>
              ))}
              <circle cx={s.x} cy={s.y} r="28" fill="transparent" />
              <circle className="career__halo" cx={s.x} cy={s.y} r="17" />
              <circle className="career__stop" cx={s.x} cy={s.y} r="8" />
              <text className="career__phase" x={s.x - 6} y={s.dir === 1 ? s.y - 48 : s.y + 44}>{s.phase}</text>
              <text className="career__period" x={s.x - 6} y={s.dir === 1 ? s.y - 28 : s.y + 66}>{s.period}</text>
            </g>
          ))}
        </svg>

        <div className="career__info" aria-live="polite">
          <strong>{current.phase}</strong>
          <p>{current.description}</p>
        </div>
      </div>

      {/* Narrow screens: the same content as a vertical line */}
      <ol className="career__list">
        {STATIONS.map((s) => (
          <li key={s.phase} style={{ '--station': s.color }}>
            <span className="career__list-period">{s.period}</span>
            <h4 className="serif">{s.phase}</h4>
            <p>{s.description}</p>
            <ul>
              {s.skills.map((skill) => <li className="tag" key={skill}>{skill}</li>)}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  )
}
