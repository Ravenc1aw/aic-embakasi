import { Link } from 'react-router-dom'
import Hero from '../components/Hero'
import ServiceBar from '../components/ServiceBar'
import CTABand from '../components/CTABand'
import Container from '../components/Container'
import SectionHeading from '../components/SectionHeading'
import Button from '../components/Button'
import { PlayIcon, YouTubeBadgeIcon } from '../components/icons/Icons'
import { EVENTS, SERMONS } from '../data/content'

export default function Home() {
  return (
    <main>
      <Hero />
      <ServiceBar />

      <section className="section section--alt">
        <Container>
          <SectionHeading
            eyebrow="EVENTS"
            title="Events at Village Church"
            subtitle="From weddings to youth camps, from conferences to community outreach — here are the kinds of events our church family hosts throughout the year."
            right={<Link to="/activities" className="link-arrow">All events →</Link>}
          />

          <div className="grid-2">
            {EVENTS.slice(0, 2).map(ev => (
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

      <section className="section section--alt">
        <Container>
          <SectionHeading
            eyebrow="SERMONS"
            title="Watch our latest messages"
            subtitle="Our Sunday services and sermons are uploaded to YouTube. Click any video to watch it on our channel."
            right={
              <Button
                variant="youtube"
                href="https://www.youtube.com/@aicembakasinrb9545"
              >
                <YouTubeBadgeIcon />
                Visit our channel
              </Button>
            }
          />

          <div className="grid-2">
            {SERMONS.map(s => (
              <a
                key={s.title}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="sermon-card"
              >
                <div className="video-card">
                  <img
                    src={s.thumbnail}
                    alt={s.title}
                    className="video-card__thumb"
                  />
                  <div className="video-card__play">
                    <PlayIcon />
                  </div>
                </div>
                <div className="video-caption">
                  <h3>{s.title}</h3>
                  <p>{s.who}{s.date ? ` · ${s.date}` : ''}</p>
                </div>
              </a>
            ))}
          </div>
        </Container>
      </section>

      <section className="section">
        <CTABand
          title="There is a place for you here"
          subtitle="Find a ministry to join, or reach out — we would love to hear from you."
          ctaLabel="Contact us →"
          ctaTo="/contact"
        />
      </section>
    </main>
  )
}
