import { Link } from 'react-router-dom'
import { FaRegBookmark } from 'react-icons/fa'
import { formatCurrency } from '../utils/helpers'

const BookmarkPanel = ({ items }) => {
  if (!items.length) {
    return (
      <div className="bookmark-panel">
        <p className="panel-title">
          <FaRegBookmark /> Bookmarked
        </p>
        <p className="muted">No saved roles yet.</p>
      </div>
    )
  }

  return (
    <div className="bookmark-panel">
      <p className="panel-title">
        <FaRegBookmark /> Bookmarked
      </p>
      <div className="bookmark-list">
        {items.map((job) => (
          <Link key={job.id} to={`/applications/${job.id}`} className="bookmark-item">
            <div>
              <p className="job-company">{job.company}</p>
              <p className="job-role">{job.role}</p>
            </div>
            <span className="badge">{formatCurrency(job.salary)}</span>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default BookmarkPanel
