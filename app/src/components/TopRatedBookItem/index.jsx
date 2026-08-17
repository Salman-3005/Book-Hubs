import {useNavigate} from 'react-router-dom'

import './index.css'

const TopRatedBookItem = ({book}) => {
  const navigate = useNavigate()

  const {id, title, author_name, cover_pic} = book

  const onClickBook = () => {
    navigate(`/books/${id}`)
  }

  return (
    <button
      type="button"
      className="top-rated-book-button"
      onClick={onClickBook}
      data-testid="bookItem"
    >
      <div className="top-rated-book-item">
        <img
          src={cover_pic}
          alt={title}
          className="top-rated-book-image"
        />

        <h3>{title}</h3>

        <p>{author_name}</p>
      </div>
    </button>
  )
}

export default TopRatedBookItem