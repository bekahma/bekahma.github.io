import type { SpotKind } from '../../data/content'

interface SpotProps {
  kind: SpotKind
  size?: number
  strokeWidth?: number
  className?: string
}

export function Spot({ kind, size = 52, strokeWidth = 1.4, className }: SpotProps) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 60 60' as const,
    fill: 'none' as const,
    stroke: 'currentColor' as const,
    strokeWidth,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    style: { display: 'block' },
    className,
  }

  switch (kind) {
    case 'spiral':
      return (
        <svg {...common}>
          <path d="M30 10 C 44 11, 49 22, 47 32 C 45 42, 35 48, 26 46 C 17 44, 13 35, 17 27 C 21 19, 31 18, 35 24 C 39 30, 34 37, 28 36 C 22 35, 22 29, 26 27" />
          <path d="M29.5 28 c 2 0 3 2 1 3" />
        </svg>
      )

    case 'robot':
      return (
        <svg {...common}>
          <rect x="16" y="18" width="28" height="22" rx="3" />
          <circle cx="23" cy="28" r="2" fill="currentColor" />
          <circle cx="37" cy="28" r="2" fill="currentColor" />
          <path d="M25 34 q 5 3 10 0" />
          <path d="M30 18 v -6" />
          <circle cx="30" cy="10" r="1.4" fill="currentColor" />
          <path d="M14 26 h -4 M46 26 h 4" />
          <path d="M22 40 v 5 M38 40 v 5" />
        </svg>
      )

    case 'layers':
      return (
        <svg {...common}>
          <path d="M14 20 h 32" />
          <path d="M14 26 h 28" />
          <path d="M14 32 h 32" />
          <path d="M14 38 h 24" />
          <path d="M14 44 h 30" />
          <path d="M50 17 v 30" />
          <path d="M8 17 q -2 15 0 30" />
        </svg>
      )
  }
}
