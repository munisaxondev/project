import { useParams, Link } from 'react-router-dom'
import { FiArrowLeft } from 'react-icons/fi'
import './pages.css'
import Img from '../components/Img'
import Cta from '../components/Cta'
import { projects } from '../data'

const WorkSingle = () => {
  const { id } = useParams()
  const project = projects.find((p) => p.id === id)

  if (!project) {
    return (
      <section className="section">
        <div className="container">
          <h1>Project not found</h1>
          <Link to="/work" className="back-link"><FiArrowLeft /> Back to Work</Link>
        </div>
      </section>
    )
  }

  return (
    <>
      <section className="single__hero">
        <div className="container">
          <h1>{project.title}</h1>
          <p className="lead">{project.excerpt}</p>

          <div className="work-meta">
            <div><span>Client</span><b>{project.client}</b></div>
            <div><span>Time Line</span><b>{project.timeline}</b></div>
            <div><span>Services</span><b>{project.services}</b></div>
            <div><span>Website</span><b>{project.website}</b></div>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="single__media">
            <Img src={project.image} alt={project.title} label={project.title} />
          </div>

          <div className="single__body">
            <Link to="/work" className="back-link"><FiArrowLeft /> Back to Work</Link>

            <div className="eyebrow">About</div>
            <h2>{project.about}</h2>

            <div className="case-block">
              <h3>Challenge</h3>
              <p>{project.challenge}</p>
            </div>
            <div className="case-block">
              <h3>Goal</h3>
              <p>{project.goal}</p>
            </div>
            <div className="case-block">
              <h3>Result</h3>
              <p>{project.result}</p>
            </div>
          </div>
        </div>
      </section>

      <Cta />
    </>
  )
}

export default WorkSingle
