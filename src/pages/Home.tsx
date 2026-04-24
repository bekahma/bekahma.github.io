import { Link } from 'react-router-dom'
import { HoverLink } from '../components/ui/HoverLink'
import { HoverText } from '../components/ui/HoverText'
import { Spot } from '../components/ui/Spot'
import { ReadingTicker } from '../components/ui/ReadingTicker'
import { Nav } from '../components/Nav'
import { identity, bio, research, writing, reading, links } from '../data/content'

export default function Home() {
  return (
    <div className="column">

      {/* ── Header ─────────────────────────────────────────────────────── */}
      <header style={{ marginBottom: 72 }}>
        <span className="wordmark">{identity.name}</span>
        <div className="meta" style={{ marginTop: 8 }}>
          {identity.tagline}
        </div>
        <Nav />
      </header>

      {/* ── Bio ────────────────────────────────────────────────────────── */}
      <section style={{ marginBottom: 72 }}>
        {bio.paragraphs.map((p, i) => (
          <p key={i} style={{ marginBottom: 18 }}>{p}</p>
        ))}
        <p style={{ color: 'var(--color-dim)', margin: 0 }}>{bio.previousPath}</p>
      </section>

      {/* ── Research & Projects ────────────────────────────────────────── */}
      <section id="research" style={{ marginBottom: 72 }}>
        <span className="section-title">research & projects</span>
        <div className="section-eyebrow">selected work, 2024 - present</div>

        <div>
          {research.map((project) => (
            <Link
              key={project.id}
              to={`/research/${project.id}`}
              className="proj-row"
              data-row
            >
              <div>
                <div className="proj-title">
                  <HoverText>{project.title}</HoverText>
                </div>
                <div className="proj-oneliner">{project.oneLiner}</div>
                <div className="proj-venue-row">
                  <span className="meta">{project.venue}</span>
                  <span className="proj-tag">
                    <span className="dot">·</span> {project.tag}
                  </span>
                </div>
              </div>
              <div className="proj-spot">
                <Spot kind={project.spot} size={54} strokeWidth={1.3} />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Writing & Notes ────────────────────────────────────────────── */}
      <section id="writing" style={{ marginBottom: 72 }}>
        <span className="section-title">writing & notes</span>
        <div className="section-eyebrow">thoughts that keep me up at night</div>

        <div>
          {writing.map((post) => (
            <Link
              key={post.id}
              to={`/writing/${post.id}`}
              className="writing-row"
              data-row
            >
              <div>
                <div className="writing-title">
                  <HoverText>{post.title}</HoverText>
                </div>
                <div className="writing-blurb">{post.blurb}</div>
              </div>
              <div className="writing-date">{post.date}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Currently Reading ──────────────────────────────────────────── */}
      <section style={{ marginBottom: 72 }}>
        <ReadingTicker items={reading} />
      </section>

      {/* ── Contact ────────────────────────────────────────────────────── */}
      <section id="contact" style={{ marginBottom: 40 }}>
        <span className="section-title">elsewhere</span>
        <div className="section-eyebrow">happy to chat :)</div>

        <div className="contact-links">
          <HoverLink href={`mailto:${links.email}`}>email</HoverLink>
          <HoverLink href={links.github} external>github</HoverLink>
          <HoverLink href={links.scholar} external>scholar</HoverLink>
          <HoverLink href={links.linkedin} external>linkedin</HoverLink>
          {/*<HoverLink href={links.cv} external>cv</HoverLink>*/}
        </div>
      </section>

      {/* ── Footer ─────────────────────────────────────────────────────── */}
      <footer className="site-footer">
        <span>last updated april 2026</span>
      </footer>

    </div>
  )
}