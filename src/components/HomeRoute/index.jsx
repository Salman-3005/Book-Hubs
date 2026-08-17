import {useEffect, useState} from 'react'
import {useNavigate} from 'react-router-dom'
import Cookies from 'js-cookie'
import {PulseLoader} from 'react-spinners'

import HeaderComponent from '../HeaderComponent'
import Footer from '../Footer'
import TopRatedBookItem from '../TopRatedBookItem'
import SomethingWentWrongComponent from '../SomethingWentWrongComponent'

import './index.css'

const HomeRoute = () => {
  const navigate = useNavigate()

  const [books, setBooks] = useState([])
  const [apiStatus, setApiStatus] = useState('INITIAL')

  const getTopRatedBooks = async () => {
    setApiStatus('LOADING')

    const jwtToken = Cookies.get('jwt_token')

    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    try {
      const response = await fetch(
        'https://apis.ccbp.in/book-hub/top-rated-books',
        options,
      )

      if (response.ok) {
        const data = await response.json()

        setBooks(data.books)
        setApiStatus('SUCCESS')
      } else {
        setApiStatus('FAILURE')
      }
    } catch (error) {
      setApiStatus('FAILURE')
    }
  }

  useEffect(() => {
    getTopRatedBooks()
  }, [])

  const renderLoader = () => (
    <div className="loader-container" data-testid="loader">
      <PulseLoader color="#ffffff" size={15} />
    </div>
  )

  const renderSuccessView = () => (
    <div className="top-rated-books-list">
      {books.map(book => (
        <TopRatedBookItem key={book.id} book={book} />
      ))}
    </div>
  )

  const renderBooksView = () => {
    switch (apiStatus) {
      case 'LOADING':
        return renderLoader()

      case 'SUCCESS':
        return renderSuccessView()

      case 'FAILURE':
        return (
          <SomethingWentWrongComponent
            onRetry={getTopRatedBooks}
          />
        )

      default:
        return null
    }
  }

  const onClickFindBooks = () => {
    navigate('/shelf')
  }

  return (
    <div className="home-page-container">
      <HeaderComponent />

      <main>
        <section className="home-banner-section">
          <div className="home-banner-content">
            <h1>Find Your Next Favorite Book</h1>

            <p>
              Discover a world of books and explore stories that inspire,
              entertain, and educate.
            </p>

            <button
              type="button"
              className="find-books-button"
              onClick={onClickFindBooks}
            >
              Find Books
            </button>
          </div>
        </section>

        <section className="top-rated-section">
          <div className="section-heading-container">
            <h2>Top Rated Books</h2>
          </div>

          {renderBooksView()}
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default HomeRoute