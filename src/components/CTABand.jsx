import Container from './Container'
import Button from './Button'

export default function CTABand({ title, subtitle, ctaLabel, ctaTo, compact = false }) {
  return (
    <Container>
      <div className={`cta-band ${compact ? 'cta-band--compact' : ''}`}>
        <h2>{title}</h2>
        <p>{subtitle}</p>
        <Button variant="gold" to={ctaTo}>{ctaLabel}</Button>
      </div>
    </Container>
  )
}