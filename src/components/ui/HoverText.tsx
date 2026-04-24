import { Underline } from './Underline'

interface HoverTextProps {
  children: React.ReactNode
  color?: string
  strokeWidth?: number
  style?: React.CSSProperties
}

// Non-anchor version: renders a <span> with the animated underline.
// Use inside whole-row <a> wrappers (via data-row) to avoid invalid nested anchors.
export function HoverText({
  children,
  color = 'var(--color-accent)',
  strokeWidth = 1.5,
  style,
}: HoverTextProps) {
  return (
    <span className="hdu" style={{ cursor: 'inherit', ...style }}>
      {children}
      <Underline color={color} strokeWidth={strokeWidth} />
    </span>
  )
}
