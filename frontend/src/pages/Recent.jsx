import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { FiClock, FiEye, FiArrowRight } from 'react-icons/fi'
import Loader from '../components/Loader'
import EmptyState from '../components/EmptyState'
import { getRecentProfiles } from '../api/github'
import toast from 'react-hot-toast'
import './Recent.css'

function Recent() {
  const [profiles, setProfiles] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchRecent = async () => {
      try {
        const { data } = await getRecentProfiles()
        setProfiles(data)
      } catch {
        toast.error('Failed to load recent profiles')
      } finally {
        setLoading(false)
      }
    }
    fetchRecent()
  }, [])

  if (loading) return <Loader />

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  return (
    <div className="recent-page">
      <div className="page-header">
        <div className="page-header-left">
          <div className="page-icon recent-page-icon">
            <FiClock />
          </div>
          <div>
            <h1 className="page-title">Recently Viewed</h1>
            <p className="page-subtitle">Profiles you've explored recently</p>
          </div>
        </div>
        {profiles.length > 0 && (
          <span className="page-count">{profiles.length} profiles</span>
        )}
      </div>

      {profiles.length === 0 ? (
        <EmptyState
          icon={FiClock}
          title="No recent profiles"
          description="Search and view GitHub profiles — they'll show up here automatically."
        />
      ) : (
        <div className="recent-list">
          {profiles.map((profile, i) => (
            <Link
              key={profile._id}
              to={`/profile/${profile.username}`}
              className="recent-card"
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              <img
                src={profile.avatar_url}
                alt={profile.username}
                className="recent-avatar"
                loading="lazy"
              />
              <div className="recent-info">
                <h3 className="recent-username">{profile.username}</h3>
                {profile.bio && (
                  <p className="recent-bio">{profile.bio}</p>
                )}
                <div className="recent-meta">
                  <span className="recent-views">
                    <FiEye /> {profile.view_count} {profile.view_count === 1 ? 'view' : 'views'}
                  </span>
                  <span className="recent-time">
                    <FiClock /> {formatDate(profile.last_viewed)}
                  </span>
                </div>
              </div>
              <FiArrowRight className="recent-arrow" />
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

export default Recent
