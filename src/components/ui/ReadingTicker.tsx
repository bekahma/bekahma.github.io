import { useState, useEffect } from 'react'
import type { ReadingItem } from '../../data/content'

interface ReadingTickerProps {
  items: ReadingItem[]
}

export function ReadingTicker({ items }: ReadingTickerProps) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused || items.length <= 1) return
    const t = setInterval(() => setIndex((v) => (v + 1) % items.length), 4200)
    return () => clearInterval(t)
  }, [paused, items.length])

  return (
    <div
      className="reading-row"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <span className="reading-label">currently reading</span>
      <span className="reading-items">
        {items.map((item, i) => (
          <span
            key={item.title}
            className={`reading-item${i === index ? ' active' : ''}`}
            style={{ position: i === 0 ? 'relative' : 'absolute', left: 0, top: 0 }}
          >
            <em className="reading-item-title">{item.title}</em>
            <span style={{ opacity: 0.55 }}> — {item.by}</span>
            {item.status !== 'reading' && (
              <span style={{ opacity: 0.4, marginLeft: 6, fontSize: '0.85em' }}>
                ({item.status})
              </span>
            )}
          </span>
        ))}
      </span>
    </div>
  )
}
