import './pages.css'
import Img from '../components/Img'
import Cta from '../components/Cta'

const awards = [
  { name: 'Awwwards SOTD', year: '2023' },
  { name: 'CSSDA SOTD', year: '2023' },
  { name: 'Awwwards Website of the Month', year: '2022' },
  { name: 'CSSDA SOTD', year: '2022' },
  { name: 'Awwwards SOTD', year: '2021' },
  { name: 'Awwwards Website of the Year', year: '2021' },
]

const About = () => {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Arik<br /><span className="serif-italic">Andersson</span></h1>
          <p className="lead">Delivering Premium Web Design and Development Services to Boost Your Online Presence.</p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="about-split">
            <Img src="/images/about.png" alt="Arik Andersson" label="Portrait" />
            <div>
              <div className="eyebrow">About Arik</div>
              <h2>Your Partner in Bringing Your Web Design Vision to Life</h2>
              <p>As a freelance web designer and developer, I bring a unique combination of creativity and technical expertise to every project. With a keen eye for design and a passion for delivering user-friendly, sophisticated web experiences, I work closely with clients to understand their needs and bring their vision to life.</p>
              <p>My approach is rooted in collaboration and communication, and I take pride in my ability to provide technical consultation in simple terms. Whether I'm developing a new website from scratch or optimizing an existing site for search engines, I always strive for excellence in both form and function.</p>
              <p>With a dedication to quality and a commitment to staying on top of the latest trends and technologies, I am confident in my ability to deliver exceptional results that exceed my clients' expectations.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="eyebrow">Awards</div>
          <ul className="awards">
            {awards.map((a, i) => (
              <li key={i}>
                <span>{a.name}</span>
                <span className="awards__year">{a.year}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Cta />
    </>
  )
}

export default About
