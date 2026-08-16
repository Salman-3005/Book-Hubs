import {useState} from 'react'
import {useNavigate} from 'react-router-dom'
import Cookies from 'js-cookie'
import {FaBookOpen, FaEye, FaEyeSlash, FaUser, FaLock} from 'react-icons/fa'

import './index.css'

const LoginPage = () => {
  const navigate = useNavigate()

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const [showPassword, setShowPassword] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const onSubmitLogin = async event => {
    event.preventDefault()

    setErrorMsg('')
    setIsLoading(true)

    const userDetails = {
      username,
      password,
    }

    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }

    try {
      const response = await fetch(
        'https://apis.ccbp.in/login',
        options,
      )

      const data = await response.json()

      if (response.ok) {
        Cookies.set('jwt_token', data.jwt_token, {
          expires: 30,
        })

        navigate('/', {replace: true})
      } else {
        setErrorMsg(data.error_msg)
      }
    } catch (error) {
      setErrorMsg('Something went wrong. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="login-page">
      <div className="background-overlay"></div>

      <div className="login-content">
        {/* LEFT SIDE */}
        <section className="welcome-section">
          <div className="welcome-content">
            <div className="brand-title">
              <h1>
                Welcome to
                <br />
                Book Hub
              </h1>

              <FaBookOpen className="brand-book-icon" />
            </div>

            <div className="gold-line"></div>

            <p className="welcome-description">
              Your one-stop destination
              <br />
              to explore, discover and
              <br />
              manage your favorite books.
            </p>

            <div className="quote-container">
              <p>
                "A room without books
                <br />
                is like a body without
                <br />
                a soul."
              </p>

              <span>— Marcus Tullius Cicero</span>
            </div>
          </div>

          <div className="scroll-message">
            <span className="mouse-icon">◯</span>
            <span>Scroll to explore</span>
          </div>
        </section>

        {/* RIGHT SIDE */}
        <section className="login-card">
          <div className="login-card-content">
            <h2>Login</h2>

            <p className="login-subtitle">
              Welcome back! Please login to continue.
            </p>

            <form onSubmit={onSubmitLogin}>
              {/* USERNAME */}
              <div className="input-group">
                <label htmlFor="username">Username</label>

                <div className="input-wrapper">
                  <FaUser className="input-icon" />

                  <input
                    id="username"
                    type="text"
                    placeholder="Enter username"
                    value={username}
                    onChange={event => setUsername(event.target.value)}
                    autoComplete="username"
                  />
                </div>
              </div>

              {/* PASSWORD */}
              <div className="input-group">
                <label htmlFor="password">Password</label>

                <div className="input-wrapper">
                  <FaLock className="input-icon" />

                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter password"
                    value={password}
                    onChange={event => setPassword(event.target.value)}
                    autoComplete="current-password"
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(prev => !prev)}
                    aria-label={
                      showPassword
                        ? 'Hide password'
                        : 'Show password'
                    }
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
              </div>

              {/* OPTIONS */}
              <div className="login-options">
                <label className="remember-me">
                  <input type="checkbox" />
                  <span>Remember me</span>
                </label>

                <button
                  type="button"
                  className="forgot-password"
                >
                  Forgot password?
                </button>
              </div>

              {/* ERROR */}
              {errorMsg !== '' && (
                <p className="error-message">
                  {errorMsg}
                </p>
              )}

              {/* LOGIN BUTTON */}
              <button
                type="submit"
                className="login-button"
                disabled={isLoading}
              >
                {isLoading ? 'Logging in...' : 'Login'}
              </button>
            </form>

            {/* DIVIDER */}
            <div className="divider">
              <span></span>
              <p>OR</p>
              <span></span>
            </div>

            {/* GOOGLE */}
            <button
              type="button"
              className="google-button"
            >
              <span className="google-icon">G</span>
              Login with Google
            </button>
          </div>
        </section>
      </div>
    </div>
  )
}

export default LoginPage