const EmptyState = ({ title, subtitle, action }) => (
  <div className="empty">
    <p className="empty-title">{title}</p>
    <p className="muted">{subtitle}</p>
    {action}
  </div>
)

export default EmptyState
