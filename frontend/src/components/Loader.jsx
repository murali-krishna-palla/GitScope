import './Loader.css'

function Loader() {
  return (
    <div className="loader-container">
      <div className="loader">
        <div className="loader-ring" />
        <div className="loader-ring" />
        <div className="loader-ring" />
      </div>
      <p className="loader-text">Loading...</p>
    </div>
  )
}

export default Loader
