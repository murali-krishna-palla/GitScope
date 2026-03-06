import { FiAlertCircle } from 'react-icons/fi'
import './EmptyState.css'

function EmptyState({ icon, title, description }) {
  const Icon = icon || FiAlertCircle

  return (
    <div className="empty-state">
      <div className="empty-icon-wrapper">
        <Icon className="empty-icon" />
      </div>
      <h3 className="empty-title">{title}</h3>
      {description && <p className="empty-desc">{description}</p>}
    </div>
  )
}

export default EmptyState
