import Container from './Container'
import Button from './Button'
import { YouTubeBadgeIcon, FacebookIcon, TikTokIcon } from './icons/Icons'

export default function Hero() {
  return (
    <div className="hero">
      <img
        src="/hero.jpeg"
        alt="AIC Embakasi Village congregation"
        className="hero__bg"
      />
      <div className="hero__overlay" />

      <Container>
        <div className="hero__inner">
          <h1 className="hero__title">
            Gathering in Faith. Growing in Grace.
          </h1>
          <p className="hero__subtitle">
            AIC Embakasi is a vibrant community rooted in faith, Hope, and Love. Join us this Sunday as we worship, learn, and walk together.
          </p>
          <div className="hero__ctas">
            <Button variant="gold" to="/activities" className="btn--hero">
              Activities
            </Button>
            <Button
              variant="youtube"
              href="https://www.youtube.com/@aicembakasinrb9545"
              className="btn--hero"
            >
              <YouTubeBadgeIcon />
              Watch on YouTube
            </Button>
          </div>

          <div className="hero__socials">
            <a
              href="https://www.facebook.com/aicembakasi19"
              aria-label="Facebook"
              className="hero__social hero__social--facebook"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FacebookIcon fill="#fff" />
            </a>
            <a
              href="https://www.tiktok.com/@aic.embakasi.chur"
              aria-label="TikTok"
              className="hero__social hero__social--tiktok"
              target="_blank"
              rel="noopener noreferrer"
            >
              <TikTokIcon fill="#fff" />
            </a>
          </div>
        </div>
      </Container>
    </div>
  )
}