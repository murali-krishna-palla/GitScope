import { VscGithub } from 'react-icons/vsc'
import { FiHeart } from 'react-icons/fi'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <VscGithub className="footer-icon" />
          <span>GitScope</span>
        </div>
        <p className="footer-text">
          Built with <FiHeart className="heart-icon" /> using React &amp; GitHub API
        </p>
        <p className="footer-copyright">
          &copy; {new Date().getFullYear()} GitScope. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer
