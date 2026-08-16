import {useCallback, useEffect, useState} from 'react'
import {BsSearch} from 'react-icons/bs'
import Cookies from 'js-cookie'

import HeaderComponent from '../HeaderComponent'
import Footer from '../Footer'
import SearchResultsComponent from '../SearchResultsComponent'
import NoBooksComponent from '../NoBooksComponent'
import SomethingWentWrongComponent from '../SomethingWentWrongComponent'

import './index.css'

const bookshelvesList = [
  {
    id: 'ALL',
    value: 'ALL',
    label: 'All',
  },
  {
    id: 'READ',
    value: 'READ',
    label: 'Read',
  },
  {
    id: 'CURRENTLY_READING',
    value: 'CURRENTLY_READING',
    label: 'Currently Reading',
  },
  {
    id: 'WANT_TO_READ',
    value: 'WANT_TO_READ',
    label: 'Want to Read',
  },
]

const BookShelvesRoute = () => {
  const [activeShelf, setActiveShelf] = useState('ALL')
  const [searchInput, setSearchInput] = useState('')
  const [searchText, setSearchText] = useState('')

  const [books, setBooks] = useState([])
  const [apiStatus, setApiStatus] = useState('INITIAL')

  const getBooks = useCallback(async () => {
    setApiStatus('LOADING')

    const jwtToken = Cookies.get('jwt_token')

    const apiUrl = `https://apis.ccbp.in/book-hub/books?shelf=${activeShelf}&search=${encodeURIComponent(
      searchText,
    )}`

    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    try {
      const response = await fetch(apiUrl, options)

      const data = await response.json()

      console.log('Books API response:', data)

      if (response.ok) {
        setBooks(data.books)
        setApiStatus('SUCCESS')
      } else {
        setApiStatus('FAILURE')
      }
    } catch (error) {
      setApiStatus('FAILURE')
    }
  }, [activeShelf, searchText])

  useEffect(() => {
    getBooks()
  }, [getBooks])

  const onClickShelf = value => {
    setActiveShelf(value)
  }

  const onChangeSearch = event => {
    setSearchInput(event.target.value)
  }

  const onClickSearch = () => {
    setSearchText(searchInput)
  }

  const onKeyDownSearch = event => {
    if (event.key === 'Enter') {
      setSearchText(searchInput)
    }
  }

  const renderLoader = () => (
    <div className="loader-container" data-testid="loader">
      <div className="loader"></div>
    </div>
  )

  const renderBooks = () => {
    if (books.length === 0) {
      return <NoBooksComponent />
    }

    return <SearchResultsComponent books={books} />
  }

  const renderView = () => {
    switch (apiStatus) {
      case 'LOADING':
        return renderLoader()

      case 'SUCCESS':
        return renderBooks()

      case 'FAILURE':
        return (
          <SomethingWentWrongComponent
            onRetry={getBooks}
          />
        )

      default:
        return null
    }
  }

  return (
    <div className="bookshelves-page">
      <HeaderComponent />

      <main className="bookshelves-main">

        {/* TOP SECTION */}
        <section className="bookshelves-top-section">

          <div className="bookshelves-heading-section">
            <h1>
              {activeShelf === 'ALL'
                ? 'All Books'
                : `${bookshelvesList.find(
                    shelf => shelf.value === activeShelf,
                  )?.label} Books`}
            </h1>

            <p>
              Explore books and find your next favorite read.
            </p>
          </div>

          {/* SEARCH */}
          <div className="search-container">
            <input
              type="search"
              placeholder="Search books"
              value={searchInput}
              onChange={onChangeSearch}
              onKeyDown={onKeyDownSearch}
            />

            <button
              type="button"
              data-testid="searchButton"
              onClick={onClickSearch}
              aria-label="Search"
            >
              <BsSearch />
            </button>
          </div>

        </section>

        {/* CONTENT */}
        <section className="bookshelves-content">

          {/* SHELVES */}
          <aside className="shelves-sidebar">

            <h2>Bookshelves</h2>

            <ul>
              {bookshelvesList.map(shelf => (
                <li key={shelf.id}>
                  <button
                    type="button"
                    className={
                      activeShelf === shelf.value
                        ? 'shelf-button active'
                        : 'shelf-button'
                    }
                    onClick={() => onClickShelf(shelf.value)}
                  >
                    {shelf.label}
                  </button>
                </li>
              ))}
            </ul>

          </aside>

          {/* BOOKS */}
          <section className="books-section">
            {renderView()}
          </section>

        </section>
      </main>

      <Footer />
    </div>
  )
}

export default BookShelvesRoute