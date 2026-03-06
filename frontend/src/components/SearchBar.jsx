import { useState } from 'react'
import { FiSearch } from 'react-icons/fi'
import './SearchBar.css'

function SearchBar({ onSearch, loading }) {
  const [query, setQuery] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (query.trim()) {
      onSearch(query.trim())
    }
  }

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <div className="search-input-wrapper">
        <FiSearch className="search-icon" />
        <input
          type="text"
          className="search-input"
          placeholder="Search GitHub users..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search GitHub users"
        />
      </div>
      <button type="submit" className="search-btn" disabled={loading || !query.trim()}>
        {loading ? (
          <span className="search-spinner" />
        ) : (
          'Search'
        )}
      </button>
    </form>
  )
}

export default SearchBar
