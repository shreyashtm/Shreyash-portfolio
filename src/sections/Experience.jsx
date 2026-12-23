import CareerLine from './CareerLine'
import './Experience.css'

const EXPERIENCE = [
  {
    company: 'Siemens Technology and Services',
    role: 'Software Engineer',
    period: 'May 2022 — Present',
    current: true,
    summary:
      'Building production data systems across the Smart Infrastructure Building Automation stack — from multi-source sensor data pipelines and forecasting models to strategic dashboards for leadership.',
    impact: ['8 analytical scopes', '100k+ daily records', '4-year progression'],
    bullets: [
      'Unified multi-vendor BMS sensor data into a single analytics-ready schema for downstream forecasting, anomaly detection, and reporting.',
      'Built and deployed ARIMA and LSTM forecasting models for energy load prediction, including rolling-window validation and stakeholder-facing reliability communication.',
      'Designed strategic fleet dashboards and dual-audience BI systems serving both facility operations and internal product stakeholders.',
      'Designed and deployed 6–8 production Tableau dashboards monitoring operational KPIs, consumption trends and system anomalies.',
      'Reduced manual reporting effort by 30% through automated data-processing and reporting workflows.',
      'Developed 20+ automated test cases in Python and C# using Selenium and Windows UI automation.',
    ],
  },
  {
    company: 'Zappkode Solutions',
    role: 'Python Developer',
    period: 'Feb 2021 — Jun 2021',
    current: false,
    summary:
      'Built data processing and analytics modules for Project Greenbill, a retail billing platform for grocery stores, petrol pumps, and retail chains.',
    impact: ['Python analytics', 'Retail transactions', 'Dashboard support'],
    bullets: [
      'Built real-time analytics modules using Python, Pandas, and NumPy for transaction reporting.',
      'Designed data processing pipelines to clean, validate, and transform transaction data.',
      'Mentored 3 interns on Python scripting, data processing, and analytical problem solving.',
    ],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="experience">
      <div className="container">
        <span className="section-label" data-reveal>Experience</span>
        <h2 className="section-title" data-reveal>
          Where the work <span className="serif gradient-text">shipped</span>
        </h2>

        <div className="experience__list">
          {EXPERIENCE.map((job, i) => (
            <article
              className={`experience__card card ${job.current ? 'experience__card--current' : ''}`}
              key={job.company}
              data-reveal
              data-reveal-delay={String(i * 0.08)}
            >
              <div className="experience__top">
                <div>
                  <h3>{job.role}</h3>
                  <p className="experience__company">{job.company}</p>
                </div>
                <span className="experience__period">{job.period}</span>
              </div>

              <p className="experience__summary">{job.summary}</p>

              <div className="experience__impact">
                {job.impact.map((item) => (
                  <span className="tag" key={item}>{item}</span>
                ))}
              </div>

              <ul className="experience__bullets">
                {job.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <CareerLine />
      </div>
    </section>
  )
}
