import { useEffect, useState } from 'react'
import { FiStar, FiTrash2, FiExternalLink, FiCode } from 'react-icons/fi'
import Loader from '../components/Loader'
import EmptyState from '../components/EmptyState'
import { getStarredRepos, deleteStarredRepo } from '../api/github'
import toast from 'react-hot-toast'
import './Starred.css'

function Starred() {
  const [repos, setRepos] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchStarred = async () => {
    try {
      const { data } = await getStarredRepos()
      setRepos(data)
    } catch {
      toast.error('Failed to load starred repos')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchStarred()
  }, [])

  const handleDelete = async (id) => {
    try {
      await deleteStarredRepo(id)
      setRepos((prev) => prev.filter((r) => r._id !== id))
      toast.success('Removed from starred')
    } catch {
      toast.error('Failed to remove repo')
    }
  }

  if (loading) return <Loader />

  return (
    <div className="starred-page">
      <div className="page-header">
        <div className="page-header-left">
          <div className="page-icon star-page-icon">
            <FiStar />
          </div>
          <div>
            <h1 className="page-title">Starred Repositories</h1>
            <p className="page-subtitle">Your bookmarked repositories for quick access</p>
          </div>
        </div>
        {repos.length > 0 && (
          <span className="page-count">{repos.length} starred</span>
        )}
      </div>

      {repos.length === 0 ? (
        <EmptyState
          icon={FiStar}
          title="No starred repositories"
          description="Star repositories from user profiles and they'll appear here."
        />
      ) : (
        <div className="starred-list">
          {repos.map((repo, i) => (
            <div
              key={repo._id}
              className="starred-card"
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              <div className="starred-card-left">
                <div className="starred-owner-avatar">
                  {repo.owner.charAt(0).toUpperCase()}
                </div>
                <div className="starred-info">
                  <h3 className="starred-name">{repo.repo_name}</h3>
                  <span className="starred-owner">{repo.owner}</span>
                  <div className="starred-meta">
                    {repo.language && (
                      <span className="starred-lang">
                        <FiCode /> {repo.language}
                      </span>
                    )}
                    <span className="starred-stars">
                      <FiStar /> {repo.stars?.toLocaleString() || 0}
                    </span>
                  </div>
                </div>
              </div>
              <div className="starred-actions">
                <a
                  href={repo.repo_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="starred-action-btn view-btn"
                  title="Open on GitHub"
                >
                  <FiExternalLink />
                </a>
                <button
                  className="starred-action-btn delete-btn"
                  onClick={() => handleDelete(repo._id)}
                  title="Remove from starred"
                >
                  <FiTrash2 />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Starred
