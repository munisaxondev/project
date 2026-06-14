import { NavLink, Link } from 'react-router-dom'
import { FiChevronDown } from 'react-icons/fi'
import './Header.css'

const Header = () => {
  return (
    <header className="header">
      <div className="container header__inner">
        <Link to="/" className="header__logo">arik.</Link>

        <nav className="header__nav">
          <ul>
            <li>
              <NavLink to="/services">Services</NavLink>
            </li>
            <li>
              <NavLink to="/work">Work</NavLink>
            </li>
            <li>
              <NavLink to="/about">About</NavLink>
            </li>
            <li>
              <NavLink to="/blog">Blog</NavLink>
            </li>
            <li className="header__dropdown">
              <span className="header__pages">
                Pages <FiChevronDown />
              </span>
              <ul className="header__menu">
                <li><Link to="/pricing">Pricing</Link></li>
                <li><Link to="/work">Work</Link></li>
                <li><Link to="/blog">Blog</Link></li>
                <li><Link to="/contact">Contact</Link></li>
              </ul>
            </li>
          </ul>
        </nav>

        <Link to="/contact" className="btn btn-gold header__cta">Let's Talk</Link>
      </div>
    </header>
  )
}

export default Header
