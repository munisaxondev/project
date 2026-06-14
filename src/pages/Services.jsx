import './pages.css'
import Img from '../components/Img'
import Cta from '../components/Cta'

const stats = [
  { value: '150+', label: 'Clients' },
  { value: '300+', label: 'Projects' },
  { value: '100%', label: 'Happy Clients' },
  { value: '100K', label: 'Followers' },
]

const blocks = [
  {
    eyebrow: 'Webdesign',
    title: 'Transforming Your Ideas into Reality',
    img: '/images/space.png',
    points: [
      { h: 'Concept', t: "I take time to understand your business needs and audience to develop a unique concept for your website. I'll create wireframes that serve as the foundation for your site's layout and functionality." },
      { h: 'UX / UI Design', t: "I'll design a user-friendly interface that is visually appealing and engages your target audience. Your website will be created to meet your brand's needs and goals while ensuring a seamless user experience." },
      { h: 'Prototype', t: "With an interactive prototype, you'll have the ability to test your website's first build before it goes live. This will ensure that your website's design and user experience are optimized for your audience's needs and preferences." },
    ],
  },
  {
    eyebrow: 'Development',
    title: 'Developing High-Performance Websites and Web Applications',
    img: '/images/solar.png',
    points: [
      { h: 'Framer', t: 'I specialize in developing web applications using Framer. From custom animations to complex interactions, I bring your web app to life.' },
      { h: 'CMS Integration', t: 'I can help you streamline your content management process by integrating a CMS into your website. Say goodbye to manual updates and hello to efficiency.' },
      { h: 'Web Design System', t: 'I use a modular design approach to create a web design system that ensures consistency throughout your website. This results in a professional and cohesive online presence.' },
    ],
  },
  {
    eyebrow: 'SEO & Content',
    title: "Boosting Your Website's Organic Search Traffic",
    img: '/images/space.png',
    points: [
      { h: 'Research', t: "I conduct thorough research to identify the best keywords and strategies to improve your website's search engine ranking." },
      { h: 'SEO Ranking', t: "My SEO services are designed to improve your website's visibility on search engines, increasing your organic traffic and driving more leads and sales." },
      { h: 'SEO Support', t: 'With ongoing SEO support, I ensure that your website stays up-to-date with the latest SEO best practices, keeping you ahead of the competition.' },
    ],
  },
]

const Services = () => {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Web Design<br /><span className="serif-italic">&amp; Framer</span></h1>
          <p className="lead">Premium web design, development, and SEO services to help your business stand out.</p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="stats">
            {stats.map((s) => (
              <div className="stat" key={s.label}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {blocks.map((b, i) => (
        <section className="section" key={b.title} style={{ paddingTop: 0 }}>
          <div className="container">
            <div className="service-block" style={{ direction: i % 2 ? 'rtl' : 'ltr' }}>
              <div className="service-block__media" style={{ direction: 'ltr' }}>
                <Img src={b.img} alt={b.title} label={b.eyebrow} />
              </div>
              <div className="service-block__body" style={{ direction: 'ltr' }}>
                <div className="eyebrow">{b.eyebrow}</div>
                <h2>{b.title}</h2>
                <div className="service-points">
                  {b.points.map((p) => (
                    <div className="service-point" key={p.h}>
                      <h4>{p.h}</h4>
                      <p>{p.t}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      <Cta />
    </>
  )
}

export default Services
