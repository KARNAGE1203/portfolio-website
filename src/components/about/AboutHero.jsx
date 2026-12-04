import './AboutHero.css'
import { toWebp } from '../../utils/image'
import PageHeroMarquee from '../PageHeroMarquee'

export default function AboutHero() {
  return (
    <section className="about-hero">
      <PageHeroMarquee word="About" />
      <div className="about-hero__photo">
        <img
          src={toWebp('/img/danish-portrait.jpg')}
          alt="Danish Saini"
          onError={(event) => {
            event.currentTarget.style.display = 'none'
          }}
        />
        <div className="about-hero__placeholder">
          <span>Danish Saini</span>
        </div>
        <div className="about-hero__overlay" />
      </div>

      <div className="about-hero__content">
        <h1 className="about-hero__heading">IT Support. Development. Design.</h1>
        <p className="about-hero__text">
          I'm Danish Saini, a technology professional working at the intersection of IT support,
          frontend development and UI/UX design. My experience includes first-line technical support,
          Salto access control, AV equipment and responsive web application development. I am most
          interested in practical technology solutions that make systems easier to use and support.
        </p>
        <div className="about-hero__actions">
          <a href="/projects" className="btn btn-primary">View My Work</a>
          <a href="/resume.pdf" className="btn btn-outline" download>Download Resume</a>
        </div>
      </div>
    </section>
  )
}
