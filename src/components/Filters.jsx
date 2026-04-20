import {
  locationTypeOptions,
  platformOptions,
  statusOptions,
} from '../utils/helpers'

const Filters = ({ filters, onChange, sortBy, onSortChange }) => {
  const handleChange = (field, value) => {
    onChange({ ...filters, [field]: value })
  }

  return (
    <div className="filter-bar">
      <div className="filter-group">
        <label>Status</label>
        <select
          value={filters.status}
          onChange={(e) => handleChange('status', e.target.value)}
        >
          <option value="all">All</option>
          {statusOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label>Platform</label>
        <select
          value={filters.platform}
          onChange={(e) => handleChange('platform', e.target.value)}
        >
          <option value="all">All</option>
          {platformOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label>Location type</label>
        <select
          value={filters.locationType}
          onChange={(e) => handleChange('locationType', e.target.value)}
        >
          <option value="all">All</option>
          {locationTypeOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label>Sort by</label>
        <select value={sortBy} onChange={(e) => onSortChange(e.target.value)}>
          <option value="appliedDate">Applied date</option>
          <option value="salary">Salary</option>
          <option value="company">Company</option>
        </select>
      </div>
    </div>
  )
}

export default Filters
