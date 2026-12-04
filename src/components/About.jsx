import './About.css'

const SKILLS = [
  'IT Support',
  'Windows 10/11',
  'Salto Access Control',
  'Microsoft 365',
  'React',
  'JavaScript',
  'Figma',
  'UX Research',
  'Git',
]

export default function About() {
  return (
    <section id="about">
      <div className="container">
        <h2 className="about__heading">Technology should work well and feel clear.</h2>
        <p className="about__text">
          I'm a technology enthusiast working across IT support, frontend development and UI/UX design.
          My experience includes supporting users in an institutional IT environment, working with access
          control and AV equipment, and developing responsive web applications. I enjoy understanding how
          technology works behind the scenes while creating digital experiences that are practical and easy to use.
        </p>

        <div className="about__skills">
          {SKILLS.map((skill) => (
            <span key={skill} className="pill">{skill}</span>
          ))}
        </div>
      </div>
    </section>
  )
}
