import Container from '../components/Container'
import Button from '../components/Button'
import { ChurchIcon } from '../components/icons/Icons'
import { SERVICES } from '../data/content'

const BELIEFS = [
  'The Bible is the inspired and trustworthy Word of God.',
  'Salvation is by grace through faith in Jesus Christ alone.',
  'The Church is one family — every member matters and every gift builds the body.',
  'We are sent to serve: evangelism, compassion and community transformation.',
]

export default function About() {
  return (
    <main>
      <section className="section">
        <Container>
          <div className="about-grid">
            <div>
              <div className="eyebrow">ABOUT US</div>
              <h2 className="section-title--lg">A house of faith in Embakasi Village</h2>

              <p style={{ marginBottom: 18 }}>
                African Inland Church — Embakasi Village is a family of believers in Nairobi, gathered under the wider fellowship of the African Inland Church of Kenya. We exist to know Christ and to make Him known — in our homes, our village and to the ends of the earth.
              </p>
              <p style={{ marginBottom: 18 }}>
                Every Sunday our sanctuary fills with families, young people and children lifting their voices in praise. Through the week we meet in fellowships, prayer meetings and ministry groups, caring for one another and serving our community.
              </p>
              <p style={{ marginBottom: 30 }}>
                Whether you are visiting Nairobi for a day or looking for a church to call home, you are most welcome among us. Come as you are — there is a seat with your name on it.
              </p>

              <div className="card card--padded">
                <h3 style={{ fontSize: 20, marginBottom: 18 }}>What we believe</h3>
                <ul className="believe-list">
                  {BELIEFS.map(b => (
                    <li key={b}>
                      <ChurchIcon stroke="#3B6EA5" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="info-panel">
              <h3>Service times</h3>
              {SERVICES.map(s => (
                <div className="row" key={s.label}>
                  <div className="service-label">{s.label}</div>
                  <div className="service-value">{s.value}</div>
                </div>
              ))}
              <Button variant="gold" to="/contact" className="btn--block">Plan your visit</Button>
            </div>
          </div>
        </Container>
      </section>
    </main>
  )
}