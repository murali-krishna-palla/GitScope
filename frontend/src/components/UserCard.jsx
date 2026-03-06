import { Link } from 'react-router-dom'
import { FiArrowRight } from 'react-icons/fi'
import './UserCard.css'

function UserCard({ user, index }) {
  return (
    <Link
      to={`/profile/${user.login}`}
      className="user-card"
      style={{ animationDelay: `${index * 0.05}s` }}
    >
      <img
        src={user.avatar_url}
        alt={user.login}
        className="user-avatar"
        loading="lazy"
      />
      <div className="user-info">
        <h3 className="user-name">{user.login}</h3>
        <span className="user-type">{user.type}</span>
      </div>
      <FiArrowRight className="user-arrow" />
    </Link>
  )
}

export default UserCard
