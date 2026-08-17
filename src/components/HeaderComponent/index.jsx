import {useLocation, useNavigate} from 'react-router-dom'
import Cookies from 'js-cookie'

import './index.css'

const HeaderComponent = () => {
  const navigate = useNavigate()
  const location = useLocation()

  const onClickLogo = () => {
    navigate('/')
  }

  const onClickHome = () => {
    navigate('/')
  }

  const onClickBookshelves = () => {
    navigate('/shelf')
  }

  const onClickLogout = () => {
    Cookies.remove('jwt_token')
    navigate('/login', {replace: true})
  }

  return (
    <header className="header-container">
      <div className="header-content">
        <button
          type="button"
          className="logo-button"
          onClick={onClickLogo}
        >
          <img
            src="data:image/webp;base64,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"
            alt="website logo"
            className="website-logo"
          />
        </button>

        <nav className="desktop-navigation">
          <button
            type="button"
            className={
              location.pathname === '/'
                ? 'nav-link active-nav-link'
                : 'nav-link'
            }
            onClick={onClickHome}
          >
            Home
          </button>

          <button
            type="button"
            className={
              location.pathname === '/shelf'
                ? 'nav-link active-nav-link'
                : 'nav-link'
            }
            onClick={onClickBookshelves}
          >
            Bookshelves
          </button>

          <button
            type="button"
            className="logout-button"
            onClick={onClickLogout}
          >
            Logout
          </button>
        </nav>

        <div className="mobile-navigation">
          <button type="button" onClick={onClickHome}>
            Home
          </button>

          <button type="button" onClick={onClickBookshelves}>
            Shelves
          </button>

          <button type="button" onClick={onClickLogout}>
            Logout
          </button>
        </div>
      </div>
    </header>
  )
}

export default HeaderComponent