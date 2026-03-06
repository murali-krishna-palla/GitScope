import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import {
  FiMapPin, FiLink, FiUsers, FiGitBranch,
  FiArrowLeft, FiCalendar, FiMail, FiBriefcase
} from 'react-icons/fi'
import { VscGithub } from 'react-icons/vsc'
import RepoCard from '../components/RepoCard'
import Loader from '../components/Loader'
import EmptyState from '../components/EmptyState'
import { getUserProfile, getUserRepos } from '../api/github'
import toast from 'react-hot-toast'
import './Profile.css'

function Profile() {
  const { username } = useParams()
  const [profile, setProfile] = useState(null)
  const [repos, setRepos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      setError(false)
      try {
        const [profileRes, reposRes] = await Promise.all([
          getUserProfile(username),
          getUserRepos(username),
        ])
        setProfile(profileRes.data)
        setRepos(reposRes.data)
      } catch {
        setError(true)
        toast.error('User not found')
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [username])

  if (loading) return <Loader />

  if (error || !profile) {
    return (
      <EmptyState
        icon={FiUsers}
        title="User not found"
        description="The GitHub user you're looking for doesn't exist or is unavailable."
      />
    )
  }

  const joinDate = new Date(profile.created_at).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
  })

  return (
    <div className="profile-page">
      <Link to="/" className="back-link">
        <FiArrowLeft /> Back to search
      </Link>

      {/* Profile Card */}
      <div className="profile-card">
        <div className="profile-card-bg" />
        <div className="profile-card-content">
          <div className="profile-avatar-section">
            <img src={profile.avatar_url} alt={profile.login} className="profile-avatar" />
            <div className="profile-badge-row">
              {profile.type === 'Organization' && (
                <span className="profile-badge org-badge">Organization</span>
              )}
              {profile.hireable && (
                <span className="profile-badge hire-badge">Available for hire</span>
              )}
            </div>
          </div>

          <div className="profile-details">
            <div className="profile-name-section">
              <h1 className="profile-displayname">{profile.name || profile.login}</h1>
              <span className="profile-username">@{profile.login}</span>
            </div>

            {profile.bio && <p className="profile-bio">{profile.bio}</p>}

            <div className="profile-stats">
              <div className="stat-item">
                <span className="stat-number">{profile.public_repos}</span>
                <span className="stat-label">Repos</span>
              </div>
              <div className="stat-divider" />
              <div className="stat-item">
                <span className="stat-number">{profile.followers.toLocaleString()}</span>
                <span className="stat-label">Followers</span>
              </div>
              <div className="stat-divider" />
              <div className="stat-item">
                <span className="stat-number">{profile.following.toLocaleString()}</span>
                <span className="stat-label">Following</span>
              </div>
            </div>

            <div className="profile-meta">
              {profile.company && (
                <span className="meta-item"><FiBriefcase /> {profile.company}</span>
              )}
              {profile.location && (
                <span className="meta-item"><FiMapPin /> {profile.location}</span>
              )}
              {profile.blog && (
                <a href={profile.blog.startsWith('http') ? profile.blog : `https://${profile.blog}`} target="_blank" rel="noopener noreferrer" className="meta-item meta-link">
                  <FiLink /> {profile.blog}
                </a>
              )}
              {profile.email && (
                <span className="meta-item"><FiMail /> {profile.email}</span>
              )}
              <span className="meta-item"><FiCalendar /> Joined {joinDate}</span>
            </div>

            <a
              href={profile.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="github-profile-btn"
            >
              <VscGithub /> View on GitHub
            </a>
          </div>
        </div>
      </div>

      {/* Repos Section */}
      <section className="repos-section">
        <div className="repos-header">
          <h2 className="repos-title">
            <FiGitBranch /> Latest Repositories
          </h2>
          <span className="repos-count">{repos.length} repos</span>
        </div>

        {repos.length === 0 ? (
          <EmptyState
            icon={FiGitBranch}
            title="No repositories"
            description="This user doesn't have any public repositories yet."
          />
        ) : (
          <div className="repos-grid">
            {repos.map((repo, i) => (
              <RepoCard key={repo.id} repo={repo} index={i} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

export default Profile
