import { Link, useLocation } from 'react-router-dom'
import { VscGithub } from 'react-icons/vsc'
import { FiStar, FiClock, FiSearch } from 'react-icons/fi'
import './Navbar.css'

function Navbar() {
  const location = useLocation()

  const isActive = (path) => location.pathname === path

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand">
          <div className="brand-icon">
            <VscGithub />
          </div>
          <span className="brand-text">
            Git<span className="brand-accent">Scope</span>
          </span>
        </Link>

        <div className="navbar-links">
          <Link to="/" className={`nav-link ${isActive('/') ? 'active' : ''}`}>
            <FiSearch />
            <span>Explore</span>
          </Link>
          <Link to="/starred" className={`nav-link ${isActive('/starred') ? 'active' : ''}`}>
            <FiStar />
            <span>Starred</span>
          </Link>
          <Link to="/recent" className={`nav-link ${isActive('/recent') ? 'active' : ''}`}>
            <FiClock />
            <span>Recent</span>
          </Link>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
