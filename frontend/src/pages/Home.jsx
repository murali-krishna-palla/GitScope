import { useState } from 'react'
import { FiSearch, FiUsers, FiStar, FiClock, FiGitBranch } from 'react-icons/fi'
import { VscGithub } from 'react-icons/vsc'
import SearchBar from '../components/SearchBar'
import UserCard from '../components/UserCard'
import EmptyState from '../components/EmptyState'
import Loader from '../components/Loader'
import { searchUsers } from '../api/github'
import toast from 'react-hot-toast'
import { Link } from 'react-router-dom'
import './Home.css'

function Home() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(false)
  const [searched, setSearched] = useState(false)

  const handleSearch = async (query) => {
    setLoading(true)
    setSearched(true)
    try {
      const { data } = await searchUsers(query)
      setUsers(data)
      if (data.length === 0) {
        toast('No users found', { icon: '🔍' })
      }
    } catch {
      toast.error('Failed to search users')
      setUsers([])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-glow" />
        <div className="hero-badge">
          <VscGithub />
          <span>Powered by GitHub API</span>
        </div>
        <h1 className="hero-title">
          Explore GitHub<br />
          <span className="hero-gradient">Like Never Before</span>
        </h1>
        <p className="hero-subtitle">
          Discover developers, explore repositories, and bookmark your favorites — all in one beautiful interface.
        </p>
        <div className="hero-search">
          <SearchBar onSearch={handleSearch} loading={loading} />
        </div>
        <div className="hero-features">
          <div className="feature-badge">
            <FiUsers />
            <span>User Search</span>
          </div>
          <div className="feature-badge">
            <FiGitBranch />
            <span>Repositories</span>
          </div>
          <div className="feature-badge">
            <FiStar />
            <span>Star & Save</span>
          </div>
          <div className="feature-badge">
            <FiClock />
            <span>History</span>
          </div>
        </div>
      </section>

      {/* Search Results */}
      {loading && <Loader />}

      {!loading && searched && users.length === 0 && (
        <EmptyState
          icon={FiSearch}
          title="No users found"
          description="Try a different search query. You can search by username or full name."
        />
      )}

      {!loading && users.length > 0 && (
        <section className="results-section">
          <div className="results-header">
            <h2 className="results-title">
              <FiUsers /> Search Results
            </h2>
            <span className="results-count">{users.length} users found</span>
          </div>
          <div className="results-grid">
            {users.map((user, i) => (
              <UserCard key={user.id} user={user} index={i} />
            ))}
          </div>
        </section>
      )}

      {/* Quick Access links when no search */}
      {!searched && (
        <section className="quick-access">
          <h2 className="section-title">Quick Access</h2>
          <div className="quick-cards">
            <Link to="/starred" className="quick-card">
              <div className="quick-icon star-icon">
                <FiStar />
              </div>
              <h3>Starred Repos</h3>
              <p>View your bookmarked repositories</p>
            </Link>
            <Link to="/recent" className="quick-card">
              <div className="quick-icon recent-icon">
                <FiClock />
              </div>
              <h3>Recent Profiles</h3>
              <p>Revisit recently viewed developers</p>
            </Link>
          </div>
        </section>
      )}
    </div>
  )
}

export default Home
