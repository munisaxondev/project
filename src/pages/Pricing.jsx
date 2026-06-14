import { Link } from 'react-router-dom'
import { FiCheck } from 'react-icons/fi'
import './pages.css'
import Cta from '../components/Cta'

const plans = [
  {
    name: 'Lite',
    price: '$3900.00',
    desc: 'Affordable web design package with a custom design, CMS integration, and responsive design for small businesses and startups.',
    features: ['Concept', 'Strategy', 'Webdesign', 'Prototype'],
    featured: false,
  },
  {
    name: 'Premium',
    price: '$6900.00',
    desc: 'Comprehensive web design package with UX/UI design, interactive prototype, Framer development, and CMS integration for medium businesses.',
    features: ['Concept', 'Strategy', 'Webdesign', 'Development'],
    featured: true,
  },
  {
    name: 'Gold',
    price: '$9900.00',
    desc: 'Elite web design package with SEO optimization, research, and SEO support for businesses looking to dominate their market.',
    features: ['Webdesign', 'Development', 'Content', 'SEO'],
    featured: false,
  },
]

const faqs = [
  {
    q: 'What is the typical turnaround time for a website project?',
    a: 'The timeline for a website project can vary depending on the complexity of the project and the specific requirements of the client. However, we work closely with our clients to establish a timeline that works for everyone and strive to deliver projects in a timely and efficient manner.',
  },
  {
    q: 'Can you help with website maintenance and updates after the project is completed?',
    a: 'Absolutely. I offer ongoing maintenance and support packages so your website stays up to date, secure, and performing at its best long after launch.',
  },
  {
    q: 'How do you ensure that my website will be optimized for search engines?',
    a: 'Every site is built with SEO best practices in mind — clean structure, fast load times, and keyword research — so your website is positioned to rank well from day one.',
  },
  {
    q: 'What is your process for website design and development?',
    a: 'My process follows five clear steps: discovery call, concept & strategy, web design, development, and onboarding — keeping you involved and informed at every stage.',
  },
]

const Pricing = () => {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="eyebrow">Pricing</div>
          <h1>Experience the Power of<br /><span className="serif-italic">Premium Webdesign</span></h1>
          <p className="lead">Choose a package that suits your needs and budget. Transparent pricing with no hidden fees.</p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="pricing-grid">
            {plans.map((plan) => (
              <div className={`price-card ${plan.featured ? 'featured' : ''}`} key={plan.name}>
                {plan.featured && <span className="price-card__badge">Popular</span>}
                <div className="plan">{plan.name}</div>
                <div className="price">{plan.price}</div>
                <p style={{ fontSize: '14px', color: 'var(--text-dim)' }}>{plan.desc}</p>
                <ul>
                  {plan.features.map((f) => (
                    <li key={f}><FiCheck /> {f}</li>
                  ))}
                </ul>
                <Link to="/contact" className={`btn ${plan.featured ? 'btn-gold' : ''}`}>Get Started</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Common Questions */}
      <section className="section">
        <div className="container">
          <div className="section-head" style={{ textAlign: 'left' }}>
            <div className="eyebrow">FAQ</div>
            <h2>Common<br /><span className="serif-italic">Questions</span></h2>
          </div>
          <div className="faq">
            {faqs.map((item) => (
              <div className="faq__item" key={item.q}>
                <h4>{item.q}</h4>
                <p>{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Cta />
    </>
  )
}

export default Pricing
