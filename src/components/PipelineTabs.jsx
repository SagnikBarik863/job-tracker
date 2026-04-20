const tabs = [
  { key: 'All', label: 'All' },
  { key: 'Applied', label: 'Applied' },
  { key: 'Interviewing', label: 'Interviewing' },
  { key: 'Offer', label: 'Offers' },
  { key: 'Rejected', label: 'Rejected' },
]

const PipelineTabs = ({ active, onChange, counts }) => {
  return (
    <div className="tabs">
      {tabs.map((tab) => (
        <button
          key={tab.key}
          type="button"
          className={`tab-btn ${active === tab.key ? 'tab-btn--active' : ''}`}
          onClick={() => onChange(tab.key)}
        >
          {tab.label}
          <span className="tab-count">
            {tab.key === 'All' ? Object.values(counts).reduce((a, b) => a + b, 0) : counts[tab.key] || 0}
          </span>
        </button>
      ))}
    </div>
  )
}

export default PipelineTabs
