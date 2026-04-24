import { HoverLink } from './ui/HoverLink'

interface ArticleShellProps {
  children: React.ReactNode
  crumb: string
}

export function ArticleShell({ children, crumb }: ArticleShellProps) {
  return (
    <div className="article-page">
      <div className="column">
        <div className="article-backrow">
          <HoverLink href="/">← rebecca ma</HoverLink>
          <span className="dot">·</span>
          <span style={{ opacity: 0.7 }}>{crumb}</span>
        </div>
        {children}
        <footer className="article-footer">
          <span>
            rebecca ma <span className="dot">·</span> april 2026
          </span>
          <HoverLink href="/">back home</HoverLink>
        </footer>
      </div>
    </div>
  )
}
