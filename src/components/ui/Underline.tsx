import { useMemo } from 'react'

interface UnderlineProps {
  color?: string
  strokeWidth?: number
  offset?: number
}

export function Underline({ color = 'currentColor', strokeWidth = 1.4, offset = 2 }: UnderlineProps) {
  const d = useMemo(() => {
    const segs = 6
    const w = 100
    let path = 'M 0 3'
    for (let i = 1; i <= segs; i++) {
      const x = (w / segs) * i
      const cx1 = x - (w / segs) * 0.6
      const cx2 = x - (w / segs) * 0.3
      const y = 3 + (Math.random() - 0.5) * 1.4
      const cy1 = 3 + (Math.random() - 0.5) * 2.2
      const cy2 = 3 + (Math.random() - 0.5) * 2.2
      path += ` C ${cx1.toFixed(2)} ${cy1.toFixed(2)}, ${cx2.toFixed(2)} ${cy2.toFixed(2)}, ${x.toFixed(2)} ${y.toFixed(2)}`
    }
    return path
  }, [])

  return (
    <svg
      className="hdu-line"
      viewBox="0 0 100 6"
      preserveAspectRatio="none"
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: -offset,
        width: '100%',
        height: 6,
        overflow: 'visible',
        pointerEvents: 'none',
      }}
    >
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </svg>
  )
}
