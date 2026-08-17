import {
  FaGoogle,
  FaTwitter,
  FaInstagram,
  FaYoutube,
} from 'react-icons/fa'

import './index.css'

const Footer = () => (
  <footer className="footer-container">
    <h2>Contact Us</h2>

    <div className="social-icons-container">
      <button type="button" aria-label="Google">
        <FaGoogle />
      </button>

      <button type="button" aria-label="Twitter">
        <FaTwitter />
      </button>

      <button type="button" aria-label="Instagram">
        <FaInstagram />
      </button>

      <button type="button" aria-label="Youtube">
        <FaYoutube />
      </button>
    </div>

    <p>Follow us to know more about Book Hub</p>
  </footer>
)

export default Footer