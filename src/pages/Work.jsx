import { Link } from 'react-router-dom'
import './pages.css'
import Img from '../components/Img'
import Cta from '../components/Cta'
import { projects } from '../data'

const Work = () => {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Work</h1>
          <p className="lead">My latest web design projects — see how we can help bring your ideas to life.</p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="work-grid">
            {projects.map((p) => (
              <Link to={`/work/${p.id}`} className="project-card" key={p.id}>
                <Img src={p.image} alt={p.title} label={p.title} />
                <div className="project-card__bar">
                  <h3>{p.title}</h3>
                  <span>{p.category}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Cta />
    </>
  )
}

export default Work
