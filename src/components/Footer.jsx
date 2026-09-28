import { Link } from 'react-router-dom'
import Container from './Container'
import Button from './Button'
import { ChurchIcon, PinIcon, PhoneIcon, MailIcon, YouTubeIcon, FacebookIcon, TikTokIcon } from './icons/Icons'

export default function Footer() {
  return (
    <footer className="site-footer">
      <Container>
        <div className="foot-grid">
          <div>
            <div className="foot-brand">
              <div className="brand-mark">
                <ChurchIcon stroke="#fff" />
              </div>
              <div className="brand-name">AIC Embakasi</div>
            </div>
            <p className="foot-intro">
              A family of faith in Embakasi, Nairobi. Open doors every Sunday — and a family for every day in between.
            </p>
            <div className="social">
              <a
                href="https://www.youtube.com/@aicembakasinrb9545"
                aria-label="YouTube"
                target="_blank"
                rel="noopener noreferrer"
              >
                <YouTubeIcon />
              </a>
              <a
                href="https://www.facebook.com/aicembakasi19"
                aria-label="Facebook"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FacebookIcon fill="#fff" />
              </a>
              <a
                href="https://www.tiktok.com/@aic.embakasi.chur"
                aria-label="TikTok"
                target="_blank"
                rel="noopener noreferrer"
              >
                <TikTokIcon fill="#fff" />
              </a>
            </div>
          </div>

          <div className="foot-col">
            <h4>VISIT US</h4>
            <div className="foot-line">
              <PinIcon stroke="#DDA15E" />
              Embakasi Village, Nairobi, Kenya
            </div>
            <div className="foot-line">
              <PhoneIcon stroke="#DDA15E" />
              +254 700 000 000
            </div>
            <div className="foot-line">
              <MailIcon stroke="#DDA15E" />
              hello@aicembakasivillage.com
            </div>
          </div>

          <div className="foot-col">
            <h4>SERVICE TIMES</h4>
            <div className="foot-service"><span>First Service</span><span>Sunday · 08:00 – 10:00</span></div>
            <div className="foot-service"><span>Second Service</span><span>Sunday · 10:30 – 12:30</span></div>
            <div className="foot-service"><span>Youth Service</span><span>Sunday · 14:00 – 16:00</span></div>
            <div className="foot-service"><span>Prayer Meeting</span><span>Wednesday · 18:00</span></div>
            <Link to="/contact">
              <Button variant="gold" className="btn--mt">Contact us</Button>
            </Link>
          </div>
        </div>

        <div className="foot-bottom">
          <span>© 2026 African Inland Church — Embakasi Village</span>
        </div>
      </Container>
    </footer>
  )
}