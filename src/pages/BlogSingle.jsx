import { useParams, Link } from 'react-router-dom'
import { FiArrowLeft } from 'react-icons/fi'
import './pages.css'
import Img from '../components/Img'
import Cta from '../components/Cta'
import { posts } from '../data'

const BlogSingle = () => {
  const { id } = useParams()
  const post = posts.find((p) => p.id === id)

  if (!post) {
    return (
      <section className="section">
        <div className="container">
          <h1>Article not found</h1>
          <Link to="/blog" className="back-link"><FiArrowLeft /> Back to Blog</Link>
        </div>
      </section>
    )
  }

  const related = posts.filter((p) => p.id !== post.id).slice(0, 3)

  return (
    <>
      <section className="single__hero">
        <div className="container">
          <h1>{post.title}</h1>
          <p className="lead">{post.excerpt}</p>

          <div className="work-meta">
            <div><span>Date</span><b>{post.date}</b></div>
            <div><span>Category</span><b>Web Design</b></div>
            <div><span>Reading Time</span><b>{post.readingTime}</b></div>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="single__media">
            <Img src={post.image} alt={post.title} label="Blog" />
          </div>

          <div className="single__body">
            <Link to="/blog" className="back-link"><FiArrowLeft /> Back to Blog</Link>

            {post.body.map((sec, i) => (
              <div key={i}>
                <h2>{sec.heading}</h2>
                <p>{sec.text}</p>
              </div>
            ))}

            <div className="conclusion">
              <h3>Conclusion</h3>
              <p>{post.conclusion}</p>
            </div>

            <div className="article-author">
              <Img src="" label="" className="av" alt="Arik Andersson" />
              <div>
                <b>Arik Andersson</b>
                <small>Framer Expert</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related News */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-head" style={{ textAlign: 'left', marginBottom: 30 }}>
            <h2>Related <span className="serif-italic">News</span></h2>
          </div>
          <div className="blog-grid">
            {related.map((p) => (
              <Link to={`/blog/${p.id}`} className="blog-card" key={p.id}>
                <div className="blog-card__media">
                  <Img src={p.image} alt={p.title} label="Blog" />
                </div>
                <div className="blog-card__body">
                  <div className="eyebrow">{p.date}</div>
                  <h3>{p.title}</h3>
                  <p className="blog-card__excerpt">{p.excerpt}</p>
                  <span className="more">Webdesign</span>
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

export default BlogSingle
