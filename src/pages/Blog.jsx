import { Link } from 'react-router-dom'
import './pages.css'
import Img from '../components/Img'
import Cta from '../components/Cta'
import { posts } from '../data'

const Blog = () => {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Blog</h1>
          <p className="lead">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor lorem.</p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="blog-grid">
            {posts.map((post) => (
              <Link to={`/blog/${post.id}`} className="blog-card" key={post.id}>
                <div className="blog-card__media">
                  <Img src={post.image} alt={post.title} label="Blog" />
                </div>
                <div className="blog-card__body">
                  <div className="eyebrow">{post.date}</div>
                  <h3>{post.title}</h3>
                  <p className="blog-card__excerpt">{post.excerpt}</p>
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

export default Blog
