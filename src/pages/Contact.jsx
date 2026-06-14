import { useState } from 'react'
import { FiArrowUpRight } from 'react-icons/fi'
import { FaInstagram, FaTwitter, FaFacebookF, FaBehance, FaDribbble, FaPinterestP } from 'react-icons/fa'
import './pages.css'
import Img from '../components/Img'
import Cta from '../components/Cta'

const socials = [
  { icon: <FaInstagram />, label: 'Instagram' },
  { icon: <FaTwitter />, label: 'Twitter' },
  { icon: <FaFacebookF />, label: 'Facebook' },
  { icon: <FaBehance />, label: 'Behance' },
  { icon: <FaDribbble />, label: 'Dribbble' },
  { icon: <FaPinterestP />, label: 'Pinterest' },
]

const Contact = () => {
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <>
      <section className="section">
        <div className="container">
          <div className="contact-split">
            <div className="contact-photo">
              <Img src="/images/about.png" alt="Arik Andersson" label="Portrait" />
            </div>

            <div className="contact-card">
              <div className="eyebrow">Contact</div>
              <h2>Let's get <span className="serif-italic">in touch.</span></h2>

              <form className="contact-form" onSubmit={handleSubmit}>
                <div>
                  <label htmlFor="name">Name</label>
                  <input id="name" type="text" placeholder="Your name" required />
                </div>
                <div>
                  <label htmlFor="email">Email</label>
                  <input id="email" type="email" placeholder="you@email.com" required />
                </div>
                <div>
                  <label htmlFor="message">Message</label>
                  <textarea id="message" rows="5" placeholder="Tell me about your project" required />
                </div>
                <button type="submit" className="btn btn-gold">
                  {sent ? 'Thanks — I will be in touch!' : <>Send Message <FiArrowUpRight /></>}
                </button>
              </form>
            </div>
          </div>

          <ul className="contact-socials">
            {socials.map((s) => (
              <li key={s.label}>
                <a href="#">{s.icon} {s.label} <FiArrowUpRight /></a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Cta />
    </>
  )
}

export default Contact
