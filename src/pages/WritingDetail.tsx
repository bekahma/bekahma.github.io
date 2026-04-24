import { useParams, Navigate } from 'react-router-dom'
import { ArticleShell } from '../components/ArticleShell'
import { writing } from '../data/content'

export default function WritingDetail() {
  const { id } = useParams<{ id: string }>()
  const post = writing.find((w) => w.id === id)

  if (!post) return <Navigate to="/" replace />

  return (
    <ArticleShell crumb="writing">
      <div className="article-eyebrow">
        {post.kind} <span className="dot">·</span> {post.date}
      </div>
      <h1 className="article-h1">{post.title}</h1>

      <p className="article-lede">{post.blurb}</p>

      {post.body ? (
        <div style={{ marginTop: 8 }}>
          <p className="article-p">{post.body}</p>
        </div>
      ) : (
        <p className="article-p" style={{ color: 'var(--color-dim)', fontStyle: 'italic' }}>
          full post coming soon~ check back or reach out if you'd like to discuss.
        </p>
      )}
    </ArticleShell>
  )
}
