import CTABand from '../components/CTABand'
import Container from '../components/Container'
import { ClockIcon } from '../components/icons/Icons'
import { MINISTRIES } from '../data/content'

export default function Ministries() {
  return (
    <main>
      <section className="section">
        <Container>
          <div className="eyebrow">MINISTRIES</div>
          <h2 className="section-title--lg">Find your people</h2>
          <p className="section-sub--wide">
            Many members, one body. Each ministry is a smaller family where you can grow, belong and serve — visitors are welcome at every gathering.
          </p>

          <div className="grid-3">
            {MINISTRIES.map(m => (
              <div key={m.name} className="card min-card">
                <h3>{m.name}</h3>
                <div className="min-time">
                  <ClockIcon stroke="#3B6EA5" />
                  {m.time}
                </div>
                <p>{m.desc}</p>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 44 }}>
            <CTABand
              compact
              title="Not sure where to start?"
              subtitle="Talk to any usher after service, or reach out — we will help you find your place."
              ctaLabel="Contact us"
              ctaTo="/contact"
            />
          </div>
        </Container>
      </section>
    </main>
  )
}