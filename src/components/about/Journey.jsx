import useInView from '../../hooks/useInView'
import './Journey.css'

const NODES = [
  {
    location: 'India',
    period: '2003–2022',
    text: 'Where it started. School topper, competitive student, and the kid who convinced his father to send him to Canada with three suitcases and a plan.',
  },
  {
    location: 'Canada',
    period: '2022–2025',
    text: 'Three years of survival jobs, a Computer Information Systems diploma from KPU, a broken immigration dream, and the most formative chapter of my life. I came back different.',
  },
  {
    location: 'Dubai',
    period: '2025–Present',
    text: 'Pursuing BSc (Hons) Computer Science at DMU Dubai while gaining practical experience in IT support, access control, AV support, frontend development and UI/UX design.',
  },
  {
    location: "What's Next",
    period: '2026–2027',
    text: 'Early-career roles across IT support, frontend development and UX/UI — with an interest in practical solutions that connect systems and people.',
    current: true,
  },
]

function JourneyItem({ node, index }) {
  const [ref, inView] = useInView()
  const side = index % 2 === 0 ? 'left' : 'right'

  return (
    <div
      ref={ref}
      className={`journey__item journey__item--${side} ${node.current ? 'journey__item--current' : ''} reveal ${inView ? 'is-visible' : ''}`}
      style={{ transitionDelay: `${index * 0.2}s` }}
    >
      <div className="journey__card">
        <span className="journey__period">{node.period}</span>
        <h3 className="journey__location">{node.location}</h3>
        <p className="journey__text">{node.text}</p>
      </div>
      <div className="journey__dot" />
    </div>
  )
}

export default function Journey() {
  const [lineRef, lineInView] = useInView({ threshold: 0.1 })

  return (
    <section id="journey" className="journey">
      <div className="container">
        <h2 className="journey__heading">Three countries. One direction.</h2>

        <div ref={lineRef} className={`journey__timeline ${lineInView ? 'is-visible' : ''}`}>
          {NODES.map((node, index) => (
            <JourneyItem key={node.location} node={node} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
