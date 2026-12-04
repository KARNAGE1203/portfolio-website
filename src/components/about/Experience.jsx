import useInView from '../../hooks/useInView'
import './Experience.css'

const EXPERIENCE = [
  {
    role: 'IT Intern',
    org: 'De Montfort University Dubai',
    location: 'Dubai, UAE',
    period: 'Sep 2026–Present',
    text: 'Providing first-line technical support to university staff and students, troubleshooting hardware, software and peripheral issues. I create access cards and assign permissions through Salto, assist with classroom and lecture-hall AV configuration, and support IT inventory, equipment documentation and system testing. My exposure to campus networking, server-room infrastructure and Microsoft Intune is developing through observation and introductory training.',
  },
  {
    role: 'Full-Stack UX/UI Designer & Developer',
    org: 'LearningZone Redesign',
    location: 'De Montfort University',
    period: 'Jun 2026',
    text: 'Led six student interviews, heuristic evaluation, lo-fi and hi-fi design, and a fully working React and Node.js rebuild with JWT authentication and a Prisma/SQLite database.',
  },
  {
    role: 'UX/UI Designer',
    org: 'FindMyTutor App',
    location: 'End-to-End Product Case Study',
    period: 'May 2026',
    text: 'Created personas, information architecture, six lo-fi wireframes, a reusable design system, and a five-screen clickable Figma prototype for discovery, booking, and confirmation.',
  },
  {
    role: 'Frontend Developer',
    org: 'Little Lemon Restaurant Website',
    location: 'Meta Frontend Capstone',
    period: 'May 2026',
    text: 'Built and deployed a responsive React 18 application with menu browsing, reservations, Context API cart state, and order tracking across more than eight views.',
  },
]

function ExperienceRow({ item, index }) {
  const [ref, inView] = useInView()

  return (
    <article
      ref={ref}
      className={`experience-row reveal ${inView ? 'is-visible' : ''}`}
      style={{ transitionDelay: `${index * 0.1}s` }}
    >
      <div className="experience-row__header">
        <h3 className="experience-row__role">{item.role}</h3>
        <span className="experience-row__period">{item.period}</span>
      </div>
      <p className="experience-row__org">{item.org} / {item.location}</p>
      <p className="experience-row__text">{item.text}</p>
    </article>
  )
}

export default function Experience() {
  return (
    <section id="experience" className="experience">
      <div className="container">
        <h2 className="section-title">Experience</h2>
        <div className="experience__list">
          {EXPERIENCE.map((item, index) => (
            <ExperienceRow key={item.role} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
