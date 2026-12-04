import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import useInView from '../../hooks/useInView'
import useDocumentTitle from '../../hooks/useDocumentTitle'
import ImageWithFallback from '../../components/ImageWithFallback'
import Icon from '../../components/Icon'
import './ProjectPage.css'

const ACCENT_CYCLE = ['var(--accent)', 'var(--accent-2)', 'var(--accent-3)']
const ACCENT_DIM_CYCLE = ['var(--accent-dim)', 'var(--accent-2-dim)', 'var(--accent-3-dim)']
const STAT_ICONS = { Role: 'user', Timeline: 'clock', Type: 'tag' }

function OverviewSection({ problem, role, timeline, type }) {
  const [ref, inView] = useInView({ threshold: 0.2 })

  return (
    <section className="overview">
      <div className="container overview__grid" ref={ref}>
        <div className={`overview__problem reveal ${inView ? 'is-visible' : ''}`}>
          <p>{problem}</p>
        </div>

        <div className="overview__stats">
          {[['Role', role], ['Timeline', timeline], ['Type', type]].map(([label, value], i) => (
            <div
              key={label}
              className={`overview__stat reveal ${inView ? 'is-visible' : ''}`}
              style={{
                transitionDelay: `${(i + 1) * 0.1}s`,
                '--card-accent': ACCENT_CYCLE[i % 3],
                '--card-accent-dim': ACCENT_DIM_CYCLE[i % 3],
              }}
            >
              <span className="icon-badge icon-badge--sm">
                <Icon name={STAT_ICONS[label]} />
              </span>
              <div className="overview__stat-text">
                <span className="overview__stat-label">{label}</span>
                <span className="overview__stat-value">{value}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ProcessSection({ steps }) {
  const [ref, inView] = useInView({ threshold: 0.2 })

  return (
    <section className="process">
      <div className="container">
        <h2 className="section-title">Process</h2>
        <div ref={ref} className="process__steps">
          {steps.map((step, i) => (
            <div
              key={step.title}
              className={`process__step reveal ${inView ? 'is-visible' : ''}`}
              style={{
                transitionDelay: `${i * 0.12}s`,
                '--card-accent': ACCENT_CYCLE[i % 3],
              }}
            >
              <span className="process__step-num">{step.number}</span>
              <span className="icon-badge icon-badge--sm">
                <Icon name={step.icon} />
              </span>
              <h3 className="process__step-title">{step.title}</h3>
              <p className="process__step-desc">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ResearchFindingsSection({ researchFindings }) {
  const { findings, heuristics } = researchFindings
  const [ref, inView] = useInView({ threshold: 0.15 })

  return (
    <section className="research">
      <div className="container">
        <h2 className="section-title">What Students Told Me</h2>
        <div ref={ref} className="research__cards">
          {findings.map((finding, i) => (
            <div
              key={i}
              className={`research__card reveal ${inView ? 'is-visible' : ''}`}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <span className="research__persona">{finding.persona}</span>
              <blockquote className="research__quote">"{finding.quote}"</blockquote>
              <p className="research__context">{finding.context}</p>
            </div>
          ))}
        </div>

        {heuristics && (
          <div className={`research__heuristics reveal ${inView ? 'is-visible' : ''}`} style={{ transitionDelay: '0.35s' }}>
            <p className="research__heuristics-label">Nielsen Heuristics — Violations Found</p>
            <div className="research__heuristics-rows">
              {heuristics.map((item, i) => (
                <div key={i} className="research__heuristic">
                  <span className="research__heuristic-name">{item.heuristic}</span>
                  <span className="research__heuristic-violation">{item.violation}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

function BeforeAfterSection({ comparisons }) {
  const [ref, inView] = useInView({ threshold: 0.15 })

  return (
    <section className="before-after">
      <div className="container">
        <h2 className="section-title">Before and After</h2>
        <div ref={ref} className="before-after__grid">
          <div className={`before-after__col reveal ${inView ? 'is-visible' : ''}`}>
            <p className="before-after__col-head before-after__col-head--before">Before</p>
            <ul className="before-after__list">
              {comparisons.map((c, i) => (
                <li key={i} className="before-after__item before-after__item--before">
                  <span className="before-after__marker" aria-hidden="true">✕</span>
                  <span>{c.before}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className={`before-after__col reveal ${inView ? 'is-visible' : ''}`} style={{ transitionDelay: '0.12s' }}>
            <p className="before-after__col-head before-after__col-head--after">After</p>
            <ul className="before-after__list">
              {comparisons.map((c, i) => (
                <li key={i} className="before-after__item before-after__item--after">
                  <span className="before-after__marker" aria-hidden="true">✓</span>
                  <span>{c.after}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

function OutcomeSection({ outcome }) {
  const { stats, note } = outcome
  const [ref, inView] = useInView({ threshold: 0.2 })

  return (
    <section className="outcome">
      <div className="container">
        <h2 className="section-title">Outcome</h2>
        <div ref={ref} className="outcome__grid">
          {stats.map((stat, i) => (
            <div
              key={i}
              className={`outcome__card reveal ${inView ? 'is-visible' : ''}`}
              style={{
                transitionDelay: `${i * 0.1}s`,
                '--card-accent': ACCENT_CYCLE[i % 3],
                '--card-accent-dim': ACCENT_DIM_CYCLE[i % 3],
              }}
            >
              <span className="outcome__value">{stat.value}</span>
              <span className="outcome__label">{stat.label}</span>
            </div>
          ))}
        </div>
        {note && (
          <p className={`outcome__note reveal ${inView ? 'is-visible' : ''}`} style={{ transitionDelay: `${stats.length * 0.1}s` }}>
            {note}
          </p>
        )}
      </div>
    </section>
  )
}

function MockupSection({ mockups }) {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [ref, inView] = useInView({ threshold: 0.2 })

  const prev = () => setActive(i => (i - 1 + mockups.length) % mockups.length)
  const next = () => setActive(i => (i + 1) % mockups.length)

  useEffect(() => {
    if (paused || !inView || mockups.length < 2) return
    const t = setInterval(() => setActive(i => (i + 1) % mockups.length), 3500)
    return () => clearInterval(t)
  }, [paused, inView, mockups.length])

  return (
    <section className="mockup-section">
      <div className="container">
        <h2 className="section-title">Screens</h2>
        <div
          ref={ref}
          className={`monitor-wrap reveal ${inView ? 'is-visible' : ''}`}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="monitor">
            <div className="monitor__body">
              <div className="monitor__camera" aria-hidden="true" />
              <div className="monitor__screen">
                {mockups.map((m, i) => (
                  <img
                    key={m.src}
                    src={m.src}
                    alt={m.alt}
                    className={`monitor__slide${i === active ? ' monitor__slide--active' : ''}`}
                    loading={i === 0 ? 'eager' : 'lazy'}
                    decoding="async"
                  />
                ))}

                <button className="monitor__chevron monitor__chevron--prev" onClick={prev} aria-label="Previous screenshot">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
                <button className="monitor__chevron monitor__chevron--next" onClick={next} aria-label="Next screenshot">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </div>
            </div>
            <div className="monitor__stand">
              <div className="monitor__neck" />
              <div className="monitor__base" />
            </div>
          </div>

          <div className="monitor__dots" role="tablist" aria-label="Screenshot navigation">
            {mockups.map((m, i) => (
              <button
                key={i}
                role="tab"
                aria-selected={i === active}
                aria-label={`View ${m.alt}`}
                className={`monitor__dot${i === active ? ' monitor__dot--active' : ''}`}
                onClick={() => setActive(i)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function WireframesSection({ wireframes }) {
  const [ref, inView] = useInView({ threshold: 0.1 })

  return (
    <section className="wireframes">
      <div className="container">
        <h2 className="section-title">From Lo-Fi to Hi-Fi</h2>
        <div ref={ref} className="wireframes__pairs">
          {wireframes.map((frame, i) => (
            <div
              key={i}
              className={`wireframes__pair reveal ${inView ? 'is-visible' : ''}`}
              style={{ transitionDelay: `${i * 0.12}s` }}
            >
              <div className="wireframes__screen">
                <div className="wireframes__img wireframes__img--lofi">
                  <img src={frame.lofi} alt={`${frame.label} wireframe`} loading="lazy" decoding="async" />
                </div>
                <span className="wireframes__badge wireframes__badge--lofi">Lo-fi</span>
              </div>

              <span className="wireframes__arrow" aria-hidden="true">→</span>

              <div className="wireframes__screen">
                <div className="wireframes__img wireframes__img--hifi">
                  <ImageWithFallback src={frame.hifi} alt={`${frame.label} final`} label={`${frame.label} — final`} />
                </div>
                <span className="wireframes__badge wireframes__badge--hifi">Hi-fi</span>
              </div>

              <p className="wireframes__label">{frame.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function GallerySection({ screenshots }) {
  const [ref, inView] = useInView({ threshold: 0.1 })
  const [activeIndex, setActiveIndex] = useState(null)

  useEffect(() => {
    if (activeIndex === null) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveIndex(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeIndex])

  return (
    <section className="gallery">
      <div className="container">
        <h2 className="section-title">Screens</h2>
        <div ref={ref} className="gallery__grid">
          {screenshots.map((shot, i) => (
            <div key={shot.src} className="gallery__item-wrap">
              <button
                type="button"
                className={`gallery__item reveal ${inView ? 'is-visible' : ''}`}
                style={{ transitionDelay: `${i * 0.1}s` }}
                onClick={() => setActiveIndex(i)}
                aria-label={`Expand screenshot: ${shot.alt}`}
              >
                <ImageWithFallback src={shot.src} alt={shot.alt} label={shot.alt} />
                <span className="gallery__item-overlay">View to expand</span>
              </button>
              {shot.label && (
                <p className="gallery__item-label">{shot.label}</p>
              )}
            </div>
          ))}
        </div>
      </div>

      {activeIndex !== null && (
        <div className="lightbox" onClick={() => setActiveIndex(null)}>
          <button
            type="button"
            className="lightbox__close"
            aria-label="Close screenshot preview"
            onClick={() => setActiveIndex(null)}
          >
            ×
          </button>
          <div className="lightbox__content" onClick={(e) => e.stopPropagation()}>
            <ImageWithFallback
              src={screenshots[activeIndex].src}
              alt={screenshots[activeIndex].alt}
              label={screenshots[activeIndex].alt}
            />
          </div>
        </div>
      )}
    </section>
  )
}

function TechStackSection({ techStack }) {
  const [ref, inView] = useInView({ threshold: 0.2 })
  const hasBackend = Boolean(techStack.backend)

  return (
    <section className="tech-stack">
      <div className="container">
        <h2 className="section-title">Built with</h2>
        <div ref={ref} className={`tech-stack__grid ${hasBackend ? '' : 'tech-stack__grid--single'}`}>
          <div
            className={`tech-stack__col reveal ${inView ? 'is-visible' : ''}`}
            style={{ '--card-accent': ACCENT_CYCLE[0], '--card-accent-dim': ACCENT_DIM_CYCLE[0] }}
          >
            <h3 className="tech-stack__heading">
              <span className="icon-badge icon-badge--sm">
                <Icon name="monitor" />
              </span>
              Frontend
            </h3>
            <ul className="tech-list">
              {techStack.frontend.map((item) => (
                <li key={item}><span className="tech-dot" />{item}</li>
              ))}
            </ul>
          </div>

          {hasBackend && (
            <div
              className={`tech-stack__col reveal ${inView ? 'is-visible' : ''}`}
              style={{ transitionDelay: '0.1s', '--card-accent': ACCENT_CYCLE[1], '--card-accent-dim': ACCENT_DIM_CYCLE[1] }}
            >
              <h3 className="tech-stack__heading">
                <span className="icon-badge icon-badge--sm">
                  <Icon name="server" />
                </span>
                Backend
              </h3>
              <ul className="tech-list">
                {techStack.backend.map((item) => (
                  <li key={item}><span className="tech-dot" />{item}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

function DecisionsSection({ decisions }) {
  const [ref, inView] = useInView({ threshold: 0.2 })

  return (
    <section className="decisions">
      <div className="container">
        <h2 className="section-title">Decisions</h2>
        <div ref={ref} className="decisions__list">
          {decisions.map((decision, i) => (
            <div
              key={decision.title}
              className={`decisions__row reveal ${inView ? 'is-visible' : ''}`}
              style={{
                transitionDelay: `${i * 0.1}s`,
                '--card-accent': ACCENT_CYCLE[i % 3],
              }}
            >
              <div className="decisions__row-left">
                <span className="decisions__row-num">{String(i + 1).padStart(2, '0')}</span>
                <span className="icon-badge">
                  <Icon name={decision.icon} />
                </span>
              </div>
              <div className="decisions__row-right">
                <h3 className="decisions__row-title">{decision.title}</h3>
                <p className="decisions__row-desc">{decision.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ReflectionSection({ paragraphs }) {
  const [ref, inView] = useInView({ threshold: 0.2 })

  return (
    <section className="reflection">
      <div className="container">
        <h2 className="section-title">Reflection</h2>
        <div ref={ref} className={`reflection__card reveal ${inView ? 'is-visible' : ''}`}>
          {paragraphs.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  )
}

function NextProjectSection({ nextProject }) {
  const [ref, inView] = useInView({ threshold: 0.2 })

  return (
    <section className="next-project-section">
      <div className="container">
        <Link
          ref={ref}
          to={`/projects/${nextProject.slug}`}
          className={`next-project reveal ${inView ? 'is-visible' : ''}`}
        >
          <div>
            <span className="next-project__label">Next Project</span>
            <h3 className="next-project__name">{nextProject.name}</h3>
          </div>
          <span className="next-project__arrow" aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  )
}

export default function ProjectPage({
  number,
  name,
  description,
  role,
  timeline,
  type,
  stack,
  heroImage,
  primaryLink,
  secondaryLink,
  problem,
  process,
  researchFindings,
  beforeAfter,
  wireframes,
  mockups,
  screenshots,
  customGallery,
  techStack,
  decisions,
  outcome,
  reflection,
  nextProject,
}) {
  useDocumentTitle(`${name} — Danish Saini`)

  return (
    <main className="project-page">
      <div className="container project-page__back-wrap">
        <Link to="/projects" className="project-page__back">← Back to Projects</Link>
      </div>

      <section className="project-hero">
        <div className="container project-hero__grid">
          <div className="project-hero__content">
            <span className="project-hero__number fade-up" style={{ animationDelay: '0s' }}>{number}</span>
            <h1 className="project-hero__name fade-up" style={{ animationDelay: '0.1s' }}>{name}</h1>
            <p className="project-hero__desc fade-up" style={{ animationDelay: '0.2s' }}>{description}</p>
            <div className="project-hero__meta fade-up" style={{ animationDelay: '0.3s' }}>
              <span>{role}</span>
              <span>{timeline}</span>
            </div>
            <div className="project-card__pills fade-up" style={{ animationDelay: '0.4s' }}>
              {stack.map((tech) => (
                <span key={tech} className="pill">{tech}</span>
              ))}
            </div>
            <div className="project-hero__actions fade-up" style={{ animationDelay: '0.5s' }}>
              <a href={primaryLink.href} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                {primaryLink.label}
              </a>
              {secondaryLink && (
                <a href={secondaryLink.href} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                  {secondaryLink.label}
                </a>
              )}
            </div>
          </div>

          <div className="project-hero__image fade-up" style={{ animationDelay: '0.2s' }}>
            <img src={heroImage} alt={name} loading="eager" decoding="async" fetchPriority="high" />
          </div>
        </div>
      </section>

      <OverviewSection problem={problem} role={role} timeline={timeline} type={type} />
      <ProcessSection steps={process} />
      {researchFindings && <ResearchFindingsSection researchFindings={researchFindings} />}
      {beforeAfter && <BeforeAfterSection comparisons={beforeAfter} />}
      {wireframes && <WireframesSection wireframes={wireframes} />}
      {mockups && mockups.length > 0 && <MockupSection mockups={mockups} />}
      {customGallery
        ? customGallery
        : screenshots && screenshots.length > 0 && <GallerySection screenshots={screenshots} />}
      {techStack && <TechStackSection techStack={techStack} />}
      <DecisionsSection decisions={decisions} />
      {outcome && <OutcomeSection outcome={outcome} />}
      <ReflectionSection paragraphs={reflection} />
      <NextProjectSection nextProject={nextProject} />
    </main>
  )
}
