import { Link } from 'react-router-dom'
import { Underline } from './Underline'

interface HoverLinkProps {
  href: string
  children: React.ReactNode
  color?: string
  strokeWidth?: number
  external?: boolean
  className?: string
  style?: React.CSSProperties
}

export function HoverLink({
  href,
  children,
  color = 'var(--color-accent)',
  strokeWidth = 1.5,
  external,
  className = '',
  style,
}: HoverLinkProps) {
  const isHash = href.startsWith('#') || href.startsWith('/#')
  const isExternal = external || href.startsWith('http') || href.startsWith('mailto:')

  if (isExternal) {
    return (
      <a
        href={href}
        className={`hdu ${className}`}
        style={style}
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}
        <Underline color={color} strokeWidth={strokeWidth} />
      </a>
    )
  }

  if (isHash) {
    return (
      <a href={href} className={`hdu ${className}`} style={style}>
        {children}
        <Underline color={color} strokeWidth={strokeWidth} />
      </a>
    )
  }

  return (
    <Link to={href} className={`hdu ${className}`} style={style}>
      {children}
      <Underline color={color} strokeWidth={strokeWidth} />
    </Link>
  )
}
