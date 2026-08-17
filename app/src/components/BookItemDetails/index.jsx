import {useCallback, useEffect, useState} from 'react'
import {useParams} from 'react-router-dom'
import Cookies from 'js-cookie'
import {BsFillStarFill} from 'react-icons/bs'

import HeaderComponent from '../HeaderComponent'
import Footer from '../Footer'
import SomethingWentWrongComponent from '../SomethingWentWrongComponent'

import './index.css'

const BookItemDetails = () => {
  const {id} = useParams()

  const [bookDetails, setBookDetails] = useState(null)
  const [apiStatus, setApiStatus] = useState('INITIAL')

  const getBookDetails = useCallback(async () => {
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
        `https://apis.ccbp.in/book-hub/books/${id}`,
        options,
      )

      const data = await response.json()

      console.log('Book details response:', data)

      if (response.ok) {
        /*
          The API response contains book_details.
        */
        setBookDetails(data.book_details)
        setApiStatus('SUCCESS')
      } else {
        setApiStatus('FAILURE')
      }
    } catch (error) {
      setApiStatus('FAILURE')
    }
  }, [id])

  useEffect(() => {
    getBookDetails()
  }, [getBookDetails])

  const renderLoader = () => (
    <div className="loader-container" data-testid="loader">
      <div className="loader"></div>
    </div>
  )

  const renderSuccessView = () => {
    const {
      title,
      author_name,
      cover_pic,
      about_book,
      rating,
      read_status,
      about_author,
    } = bookDetails

    return (
      <div className="book-details-container">
        <div className="book-details-card">

          {/* BOOK IMAGE */}
          <div className="book-image-container">
            <img
              src={cover_pic}
              alt={title}
              className="book-details-image"
            />
          </div>

          {/* BOOK INFORMATION */}
          <div className="book-information">

            <h1 className="book-title">
              {title}
            </h1>

            <p className="book-author">
              by {author_name}
            </p>

            {/* RATING */}
            <div className="rating-container">
              <span className="rating">
                {rating}
              </span>

              <BsFillStarFill className="star-icon" />
            </div>

            {/* READ STATUS */}
            <p className="read-status">
              {read_status}
            </p>

            {/* ABOUT BOOK */}
            <div className="about-section">
              <h2>About Book</h2>

              <p>{about_book}</p>
            </div>

            {/* ABOUT AUTHOR */}
            <div className="about-section">
              <h2>About Author</h2>

              <p>{about_author}</p>
            </div>

          </div>
        </div>
      </div>
    )
  }

  const renderView = () => {
    switch (apiStatus) {
      case 'LOADING':
        return renderLoader()

      case 'SUCCESS':
        return renderSuccessView()

      case 'FAILURE':
        return (
          <SomethingWentWrongComponent
            onRetry={getBookDetails}
          />
        )

      default:
        return null
    }
  }

  return (
    <div className="book-details-page">

      <HeaderComponent />

      <main>
        {renderView()}
      </main>

      <Footer />

    </div>
  )
}

export default BookItemDetails