import Container from './Container'

const SERVICES = [
  { label: 'FIRST SERVICE', value: 'Sunday · 08:00 – 10:00' },
  { label: 'SECOND SERVICE', value: 'Sunday · 10:30 – 12:30' },
  { label: 'YOUTH SERVICE', value: 'Sunday · 14:00 – 16:00' },
  { label: 'PRAYER MEETING', value: 'Wednesday · 18:00' },
]

export default function ServiceBar() {
  return (
    <div className="service-bar">
      <Container>
        <div className="service-grid">
          {SERVICES.map(s => (
            <div key={s.label}>
              <div className="service-label">{s.label}</div>
              <div className="service-value">{s.value}</div>
            </div>
          ))}
        </div>
      </Container>
    </div>
  )
}