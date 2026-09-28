import Container from '../components/Container'
import { EVENTS } from '../data/content'

export default function Activities() {
  return (
    <main>
      <section className="section">
        <Container>
          <div className="eyebrow">EVENTS</div>
          <h2 className="section-title--lg">Events at AIC Embakasi</h2>
          <p className="section-sub--wide">
            From weddings to youth camps, from conferences to community outreach — here are the kinds of events our church family hosts throughout the year. Everyone is welcome.
          </p>

          <div className="grid-2">
            {EVENTS.map(ev => (
              <div key={ev.title} className="card event-card">
                <span className={`tag ${ev.tagStyle === 'alt' ? 'tag--alt' : ''}`}>
                  {ev.tag}
                </span>
                <h3>{ev.title}</h3>
                <p>{ev.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </main>
  )
}