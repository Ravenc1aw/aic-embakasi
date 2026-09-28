import Container from '../components/Container'
import Button from '../components/Button'
import { PinIcon, PhoneIcon, MailIcon, ClockIcon, WhatsAppIcon } from '../components/icons/Icons'
import { CONTACT } from '../data/content'

export default function Contact() {
  return (
    <main>
      <section className="section">
        <Container>
          <div className="contact-grid">
            <div className="contact-cards">
              <div className="card contact-card">
                <h3><PinIcon stroke="#3B6EA5" />Visit</h3>
                <div className="lines"><div>{CONTACT.address}</div></div>
              </div>

              <div className="card contact-card">
                <h3><PhoneIcon stroke="#3B6EA5" />Call</h3>
                <div className="lines"><div>{CONTACT.phone}</div></div>
              </div>

              <div className="card contact-card">
                <h3><MailIcon stroke="#3B6EA5" />Email</h3>
                <div className="lines"><div>{CONTACT.email}</div></div>
              </div>

              <div className="card contact-card">
                <h3><ClockIcon stroke="#3B6EA5" />Service times</h3>
                <div className="lines">
                  <div><b>First Service:</b> Sunday · 08:00 – 10:00</div>
                  <div><b>Second Service:</b> Sunday · 10:30 – 12:30</div>
                  <div><b>Youth Service:</b> Sunday · 14:00 – 16:00</div>
                  <div><b>Prayer Meeting:</b> Wednesday · 18:00</div>
                </div>
              </div>
            </div>

            <div className="card card--form">
              <Button
                variant="whatsapp"
                href={`https://wa.me/${CONTACT.whatsapp}`}
                className="btn--block"
              >
                <WhatsAppIcon />
                WhatsApp Us
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </main>
  )
}