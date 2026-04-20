import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import SearchBar from '../components/SearchBar'
import Filters from '../components/Filters'
import JobCard from '../components/JobCard'
import BookmarkPanel from '../components/BookmarkPanel'
import PipelineTabs from '../components/PipelineTabs'
import EmptyState from '../components/EmptyState'
import useApplications from '../hooks/useApplications'
import useDebounce from '../hooks/useDebounce'
import { sortApplications } from '../utils/helpers'

const Applications = () => {
  const { applications, deleteApplication, toggleBookmark, stageCounts } =
    useApplications()

  const [search, setSearch] = useState('')
  const [filters, setFilters] = useState({
    status: 'all',
    platform: 'all',
    locationType: 'all',
  })
  const [sortBy, setSortBy] = useState('appliedDate')
  const [activeTab, setActiveTab] = useState('All')

  const debouncedSearch = useDebounce(search, 350)

  const filtered = useMemo(() => {
    let list = [...applications]

    if (activeTab !== 'All') {
      list = list.filter((item) =>
        activeTab === 'Interviewing'
          ? ['Interviewing', 'Interview Scheduled'].includes(item.status)
          : item.status === activeTab,
      )
    }

    if (filters.status !== 'all') {
      list = list.filter((item) => item.status === filters.status)
    }
    if (filters.platform !== 'all') {
      list = list.filter((item) => item.platform === filters.platform)
    }
    if (filters.locationType !== 'all') {
      list = list.filter((item) => item.locationType === filters.locationType)
    }
    if (debouncedSearch) {
      const term = debouncedSearch.toLowerCase()
      list = list.filter(
        (item) =>
          item.company.toLowerCase().includes(term) ||
          item.role.toLowerCase().includes(term),
      )
    }

    return sortApplications(list, sortBy)
  }, [applications, filters, sortBy, debouncedSearch, activeTab])

  const bookmarked = applications.filter((item) => item.bookmarked)

  const handleDelete = (id) => {
    deleteApplication(id)
    toast.success('Application removed')
  }

  const handleBookmark = (id) => {
    toggleBookmark(id)
  }

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <p className="eyebrow">Applications</p>
          <h1>Manage your pipeline</h1>
          <p className="muted">Search, filter, sort, and update every application quickly.</p>
        </div>
        <Link to="/applications/new" className="primary-btn">
          + Add application
        </Link>
      </div>

      <SearchBar value={search} onChange={setSearch} />
      <PipelineTabs active={activeTab} onChange={setActiveTab} counts={stageCounts} />
      <Filters
        filters={filters}
        onChange={setFilters}
        sortBy={sortBy}
        onSortChange={setSortBy}
      />

      <div className="grid two-col">
        <div>
          {filtered.length ? (
            <div className="job-grid">
              {filtered.map((job) => (
                <JobCard
                  key={job.id}
                  job={job}
                  onDelete={handleDelete}
                  onBookmark={handleBookmark}
                />
              ))}
            </div>
          ) : (
            <EmptyState
              title="No applications match"
              subtitle="Try clearing filters or adding a new application."
              action={
                <Link className="secondary-btn" to="/applications/new">
                  Add application
                </Link>
              }
            />
          )}
        </div>
        <BookmarkPanel items={bookmarked} />
      </div>
    </div>
  )
}

export default Applications
