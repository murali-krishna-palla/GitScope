import { FiStar, FiGitBranch, FiExternalLink } from 'react-icons/fi'
import { GoRepoForked } from 'react-icons/go'
import toast from 'react-hot-toast'
import { starRepo } from '../api/github'
import './RepoCard.css'

const langColors = {
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  Python: '#3572A5',
  Java: '#b07219',
  'C++': '#f34b7d',
  C: '#555555',
  'C#': '#178600',
  Go: '#00ADD8',
  Rust: '#dea584',
  Ruby: '#701516',
  PHP: '#4F5D95',
  Swift: '#F05138',
  Kotlin: '#A97BFF',
  Dart: '#00B4AB',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Shell: '#89e051',
  Vue: '#41b883',
  Lua: '#000080',
}

function RepoCard({ repo, index }) {
  const handleStar = async (e) => {
    e.preventDefault()
    try {
      const { data } = await starRepo({
        repo_name: repo.name,
        owner: repo.owner.login,
        language: repo.language,
        stars: repo.stargazers_count,
        repo_url: repo.html_url,
      })
      toast.success(data.message)
    } catch {
      toast.error('Failed to star repository')
    }
  }

  return (
    <div className="repo-card" style={{ animationDelay: `${index * 0.05}s` }}>
      <div className="repo-header">
        <div className="repo-title-row">
          <FiGitBranch className="repo-icon" />
          <h3 className="repo-name">{repo.name}</h3>
        </div>
        <div className="repo-actions">
          <button className="repo-star-btn" onClick={handleStar} title="Star this repo">
            <FiStar />
          </button>
          <a
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="repo-link-btn"
            title="Open on GitHub"
          >
            <FiExternalLink />
          </a>
        </div>
      </div>

      {repo.description && (
        <p className="repo-description">{repo.description}</p>
      )}

      <div className="repo-meta">
        {repo.language && (
          <span className="repo-lang">
            <span
              className="lang-dot"
              style={{ background: langColors[repo.language] || '#8b9dc3' }}
            />
            {repo.language}
          </span>
        )}
        <span className="repo-stat">
          <FiStar /> {repo.stargazers_count.toLocaleString()}
        </span>
        <span className="repo-stat">
          <GoRepoForked /> {repo.forks_count.toLocaleString()}
        </span>
      </div>
    </div>
  )
}

export default RepoCard
