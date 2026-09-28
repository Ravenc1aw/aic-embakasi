import { Link } from 'react-router-dom'

const VARIANT_CLASS = {
  primary: 'btn--primary',
  gold: 'btn--gold',
  outline: 'btn--outline',
  ghostLight: 'btn--ghost-light',
  youtube: 'btn--youtube',
  whatsapp: 'btn--whatsapp',
}

export default function Button({
  variant = 'primary',
  to,
  href,
  onClick,
  children,
  className = '',
  type = 'button',
}) {
  const classes = `btn ${VARIANT_CLASS[variant] || ''} ${className}`.trim()

  if (to) return <Link to={to} className={classes}>{children}</Link>
  if (href) return <a href={href} className={classes}>{children}</a>
  return <button type={type} onClick={onClick} className={classes}>{children}</button>
}