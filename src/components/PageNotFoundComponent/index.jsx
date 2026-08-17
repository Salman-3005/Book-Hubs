import {useNavigate} from 'react-router-dom'

import './index.css'

const PageNotFoundComponent = () => {
  const navigate = useNavigate()

  const onClickHome = () => {
    navigate('/')
  }

  return (
    <div className="not-found-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/not-found-blog-img.png"
        alt="not found"
        className="not-found-image"
      />

      <h1>Page Not Found</h1>

      <p>
        The page you are looking for does not exist.
      </p>

      <button type="button" onClick={onClickHome}>
        Go Home
      </button>
    </div>
  )
}

export default PageNotFoundComponent