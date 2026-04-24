import { useParams, Navigate } from 'react-router-dom'
import { HoverLink } from '../components/ui/HoverLink'
import { ArticleShell } from '../components/ArticleShell'
import { research } from '../data/content'

export default function ResearchDetail() {
  const { id } = useParams<{ id: string }>()
  const project = research.find((r) => r.id === id)

  if (!project) return <Navigate to="/" replace />

  return (
    <ArticleShell crumb="research">
      <div className="article-eyebrow">{project.tag}</div>
      <h1 className="article-h1">{project.title}</h1>

      <dl className="article-kv">
        <dt>venue</dt>
        <dd>{project.venue}</dd>
        <dt>year</dt>
        <dd>{project.year}</dd>
      </dl>

      <p className="article-lede">{project.oneLiner}</p>

      <h2 className="article-h2">the problem</h2>
      <p className="article-p">{project.problem}</p>

      <h2 className="article-h2">contribution</h2>
      <p className="article-p">{project.contribution}</p>

      <h2 className="article-h2">findings</h2>
      <p className="article-p">{project.findings}</p>

      <h2 className="article-h2">takeaway</h2>
      <p className="article-p">{project.takeaway}</p>

      {project.links.length > 0 && (
        <div style={{ marginTop: 40, display: 'flex', gap: 16 }}>
          {project.links.map((l) => (
            <span key={l.label} className="article-chip">
              {l.href === '#' ? (
                <span style={{ opacity: 0.5 }}>{l.label} (coming soon)</span>
              ) : (
                <HoverLink href={l.href} external>{l.label}</HoverLink>
              )}
            </span>
          ))}
        </div>
      )}
    </ArticleShell>
  )
}
