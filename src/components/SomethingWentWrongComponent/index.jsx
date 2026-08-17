import './index.css'

const SomethingWentWrongComponent = ({onRetry}) => (
  <div className="failure-container">
    <img
      src="https://assets.ccbp.in/frontend/react-js/students-failure-view.png"
      alt="failure view"
      className="failure-image"
    />

    <h2>Something went wrong</h2>

    <p>
      We are having trouble loading this page. Please try again.
    </p>

    <button type="button" onClick={onRetry}>
      Try Again
    </button>
  </div>
)

export default SomethingWentWrongComponent