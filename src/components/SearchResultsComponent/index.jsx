import {useNavigate} from 'react-router-dom'
import {BsFillStarFill} from 'react-icons/bs'

import './index.css'

const SearchResultsComponent = ({books}) => {
  const navigate = useNavigate()

  const onClickBook = id => {
    navigate(`/books/${id}`)
  }

  return (
    <div className="search-results-list">
      {books.map(book => (
        <button
          type="button"
          className="search-book-button"
          key={book.id}
          data-testid="bookItem"
          onClick={() => onClickBook(book.id)}
        >
          <article className="search-book-card">
            <img
              src={book.cover_pic}
              alt={book.title}
              className="search-book-image"
            />

            <div className="search-book-info">
              <h3>{book.title}</h3>

              <p className="author-name">{book.author_name}</p>

              <div className="rating-container">
                <span>Rating</span>

                <BsFillStarFill className="star-icon" />

                <span>{book.rating}</span>
              </div>

              <p className="read-status">
                {book.read_status}
              </p>
            </div>
          </article>
        </button>
      ))}
    </div>
  )
}

export default SearchResultsComponent