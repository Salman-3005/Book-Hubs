import './index.css'

const NoBooksComponent = () => (
  <div className="no-books-container">
    <img
      src="https://assets.ccbp.in/frontend/react-js/no-books-found.png"
      alt="no books"
      className="no-books-image"
    />

    <h2>No Books Found</h2>

    <p>Try changing your search or bookshelf.</p>
  </div>
)

export default NoBooksComponent