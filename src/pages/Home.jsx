import { Link } from 'react-router-dom'
import { FiArrowUpRight } from 'react-icons/fi'
import './pages.css'

import Img from '../components/Img'
import Cta from '../components/Cta'
import { projects } from '../data'

const services = [
  { num: '01', title: 'Web Design', text: 'Visually stunning web designs that captivate your audience by blending your brand voice and customer needs.', link: 'About Webdesign' },
  { num: '02', title: 'Development', text: 'Get custom web development solutions that are tailored to your specifications, designed to deliver a flawless user experience.', link: 'About Webflow' },
  { num: '03', title: 'Content & SEO', text: 'Proven SEO strategies that enhance your online performance, bringing you to the forefront of organic search results.', link: 'About SEO' },
]

const Home = () => {
  return (
    <>
      
      <section className="hero">
        <div className="hero__media">
          <Img src="/images/hero.jpg" alt="Arik Andersson" label="Portrait" />
        </div>
        <div className="container hero__content">
          <h1>
            Web Designer<br />
            <span className="serif-italic">&amp; Developer</span>
          </h1>
          <p className="hero__sub">
            Premium web design, development, and SEO services to help your business stand out.
          </p>
        </div>
      </section>

      
      <div className="container">
        <div className="logos">
          <span>LOGO</span>
          <span>logoipsum</span>
          <span>LOGO</span>
          <span>∞</span>
          <span>LOGOIPSUM</span>
          <span>N</span>
        </div>
      </div>

     
      <section className="section">
        <div className="container">
          <div className="cards-3">
            {services.map((s) => (
              <div className="feature-card" key={s.num}>
                <div className="num">{s.num}</div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <span className="more">{s.link} <FiArrowUpRight /></span>
              </div>
            ))}
          </div>
        </div>
      </section>

     
      <section className="section">
        <div className="container">
          <div className="section-head" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', textAlign: 'left' }}>
            <h2>Selected <span className="serif-italic">Work</span></h2>
            <Link to="/work" className="more" style={{ color: 'var(--gold)' }}>See all <FiArrowUpRight /></Link>
          </div>
          <div className="work-grid">
            {projects.slice(0, 4).map((p) => (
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

    
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">The Process</div>
            <h2>Your Website <span className="serif-italic">in 5 steps</span></h2>
            <p>Our process ensures that we create a website tailored to your business needs.</p>
          </div>
          <div className="steps">
            <div className="step">
              <span className="tag">2 Hours</span>
              <div className="eyebrow">Do we match?</div>
              <h3>Discovery Call</h3>
              <p>Before we start, we determine if and how I can help you. What are your requirements for your new website? Why do you need a new website? What goals do you have, and what problems can we solve with a new website?</p>
              <ul>
                <li>We get to know each other better</li>
                <li>Determine how I can best assist you</li>
                <li>Understand the goals you have for your website</li>
              </ul>
            </div>
            <div className="step">
              <span className="tag">1 Week</span>
              <div className="eyebrow">Lorem Ipsum</div>
              <h3>Concept &amp; Strategy</h3>
              <p>Together, we develop a strategy that successfully combines your goals with the needs of your target audience. Based on this concept, I create the first wireframes and an interactive prototype. This provides us with a very good impression of the website and the user interface.</p>
              <ul>
                <li>UX Design</li>
                <li>Wireframes</li>
                <li>Interactive Prototype</li>
              </ul>
            </div>
            <div className="step">
              <span className="tag">1 Week</span>
              <div className="eyebrow">Some Magic</div>
              <h3>Web Design</h3>
              <p>Now comes the magic. Based on the previously developed concept, I create a high-end screen design perfectly tailored to your brand. A web design that sets you apart from your competition, fits your target audience ideally, and provides an excellent user experience.</p>
              <ul>
                <li>High-end web design tailored to your brand</li>
                <li>Interactive prototype of the design</li>
              </ul>
            </div>
            <div className="step">
              <span className="tag">2 Weeks</span>
              <div className="eyebrow">More Magic</div>
              <h3>Development</h3>
              <p>In this step, we breathe life into your new high-end design. You will receive a custom-built website using a modular web design system and CMS integration. Animations will add the necessary flair to your site and set you apart from the boring competition.</p>
              <ul>
                <li>Custom framer website</li>
                <li>Modular web design systems</li>
                <li>CMS integration</li>
              </ul>
            </div>
            <div className="step">
              <span className="tag">2 Hours</span>
              <div className="eyebrow">Ready to go</div>
              <h3>Website Onboarding</h3>
              <p>In a personal Framer workshop, I will show you how to make changes to your new website quickly and easily. Additionally, you will receive personalized Framer video tutorials that you can access at any time. Edit your Framer website without a complicated backend or the need for an additional programmer. It's as simple as that.</p>
              <ul>
                <li>Personal workshop</li>
                <li>Personalized video tutorials</li>
                <li>Edit text and images directly on your website</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>What my<br /><span className="serif-italic">clients say</span></h2>
            <p>See what my clients have to say about working with me and the results I helped them achieve.</p>
          </div>
          <div className="testimonials">
            {[
              { name: 'John Smith', role: 'ABC Company', title: "Amazing Results with Arik's Premium Web Design Services.", text: 'Arik is a top-notch web designer who created a stunning website for my business. He was attentive to my needs and provided excellent customer service throughout the entire process. I highly recommend his services.' },
              { name: 'David Kim', role: 'Design Inc.', title: 'Expert Webflow and SEO Services: Excellent Work, Great Results.', text: 'Working with Arik on my website redesign was a fantastic experience. He was able to take my vision and turn it into a beautiful and functional website. His attention to detail and creative approach is unmatched. I couldn\'t be happier with the end result.' },
              { name: 'Karen Lee', role: 'Redwood Technologies', title: 'Professional, Collaborative Web Design Experience with Arik.', text: 'I had the pleasure of working with Arik on a website development project and was blown away by his expertise and professionalism. He made the process seamless and delivered a website that exceeded our expectations. I highly recommend Arik for all your web development needs.' },
              { name: 'Andrew Thompson', role: 'Silverstone Corporation', title: 'Expertise in Web Design: Second to None with Arik.', text: 'Arik is not only an exceptional web designer, but also a pleasure to work with. He took the time to understand my business and its unique needs, and created a website that perfectly represents my brand. I highly recommend Arik\'s services to anyone looking for a top-quality web designer.' },
              { name: 'Emily Davis', role: 'Greenway Industries', title: 'Web Design and Content Solutions: Stand Out from the Crowd.', text: 'Arik\'s SEO services have helped my business improve its online presence and increase traffic to our website. He is knowledgeable, professional, and provides excellent results. I highly recommend him for all your SEO needs.' },
              { name: 'Ryan Chen', role: 'Golden Gate Solutions', title: 'High-Quality Web Design: Exceptional Attention to Detail with Arik.', text: 'Arik\'s development services are top-notch. He is able to take complex ideas and turn them into functional, user-friendly websites. His attention to detail and commitment to customer satisfaction are unmatched. I highly recommend Arik for all your web development needs.' },
            ].map((t) => (
              <div className="testimonial" key={t.name}>
                <h3>{t.title}</h3>
                <p>{t.text}</p>
                <div className="testimonial__author">
                  <Img src="" label="" className="av" alt={t.name} />
                  <div>
                    <b>{t.name}</b>
                    <small>{t.role}</small>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Cta />
    </>
  )
}

export default Home
