import { Link } from 'react-router-dom'
import { FiArrowUpRight } from 'react-icons/fi'

const Cta = () => {
  return (
    <section className="cta">
      <div className="container">
        <div className="eyebrow">Project in mind?</div>
        <h2>
          Let's make your<br />
          <span className="serif-italic">Website shine</span>
        </h2>
        <p>Premium web design, webflow, and SEO services to help your business stand out.</p>
        <Link to="/contact" className="btn btn-gold">
          Get in touch <FiArrowUpRight />
        </Link>
      </div>
    </section>
  )
}

export default Cta
