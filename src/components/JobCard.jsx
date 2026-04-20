import { Link } from 'react-router-dom'
import { FaBookmark, FaRegBookmark, FaTrash, FaPen, FaCalendarAlt } from 'react-icons/fa'
import { getStatusTone, formatCurrency, safeDomainFromCompany } from '../utils/helpers'

const JobCard = ({ job, onDelete, onBookmark }) => {
  const tone = getStatusTone(job.status)
  const domain = safeDomainFromCompany(job.website || job.company)

  return (
    <div className="job-card">
      <div className="job-card__header">
        <img
          src={`https://logo.clearbit.com/${domain}`}
          alt={`${job.company} logo`}
          onError={(e) => {
            e.currentTarget.style.display = 'none'
          }}
        />
        <div>
          <p className="job-company">{job.company}</p>
          <p className="job-role">{job.role}</p>
          <p className="job-location">{job.location}</p>
        </div>
        <span
          className="status-pill"
          style={{ backgroundColor: tone.bg, color: tone.color }}
        >
          {job.status}
        </span>
      </div>

      <div className="job-card__meta">
        <span>{formatCurrency(job.salary)}</span>
        <span>{job.platform}</span>
        <span>
          Applied&nbsp;
          <strong>{job.appliedDate || '—'}</strong>
        </span>
        {job.interviewDate && (
          <span className="interview">
            <FaCalendarAlt /> {job.interviewDate}
          </span>
        )}
      </div>

      <p className="job-notes">{job.notes || 'No notes yet.'}</p>

      <div className="job-card__actions">
        <button
          type="button"
          className="ghost-btn"
          onClick={() => onBookmark(job.id)}
          aria-label="bookmark"
        >
          {job.bookmarked ? <FaBookmark color="var(--primary)" /> : <FaRegBookmark />}
        </button>
        <Link to={`/applications/${job.id}`} className="ghost-btn" aria-label="edit">
          <FaPen />
        </Link>
        <button
          type="button"
          className="ghost-btn danger"
          onClick={() => onDelete(job.id)}
          aria-label="delete"
        >
          <FaTrash />
        </button>
      </div>
    </div>
  )
}

export default JobCard
