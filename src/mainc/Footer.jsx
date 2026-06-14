import { Link } from 'react-router-dom'
import { FaInstagram, FaTwitter, FaDribbble, FaBehance } from 'react-icons/fa'
import { FiArrowUpRight } from 'react-icons/fi'
import './Footer.css'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Link to="/" className="footer__logo">arik.</Link>
          <ul className="footer__social">
            <li><a href="#"><FaInstagram /> Instagram</a></li>
            <li><a href="#"><FaTwitter /> Twitter</a></li>
            <li><a href="#"><FaDribbble /> Dribbble</a></li>
            <li><a href="#"><FaBehance /> Behance</a></li>
          </ul>
        </div>

        <div className="footer__col">
          <h4>Pages</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="footer__col">
          <h4>CMS</h4>
          <ul>
            <li><Link to="/work">Work</Link></li>
            <li><Link to="/work/space">Work Single</Link></li>
            <li><Link to="/blog">Blog</Link></li>
            <li><Link to="/blog/framer">Blog Post</Link></li>
          </ul>
        </div>

        <div className="footer__col">
          <h4>Utility Pages</h4>
          <ul>
            <li><Link to="/">404 Error Page</Link></li>
            <li><Link to="/">Password Protected</Link></li>
            <li><Link to="/">Styleguide</Link></li>
            <li><Link to="/">Licensing</Link></li>
            <li><Link to="/">Changelog</Link></li>
          </ul>
          <Link to="/contact" className="footer__more">
            More Templates <FiArrowUpRight />
          </Link>
        </div>
      </div>

      <div className="container footer__bottom">
        <p>© 2022 Made by Pawel Gola. Powered by Framer.</p>
        <p>To top ↑</p>
      </div>
    </footer>
  )
}

export default Footer
