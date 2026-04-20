import { FaBriefcase, FaCalendarCheck, FaHandshake, FaTimesCircle } from 'react-icons/fa'
import StatCard from '../components/StatCard'
import StagePieChart from '../components/charts/StagePieChart'
import MonthlyTrendChart from '../components/charts/MonthlyTrendChart'
import useApplications from '../hooks/useApplications'
import Loader from '../components/Loader'
import { formatCurrency } from '../utils/helpers'

const Dashboard = () => {
  const {
    applications,
    stats,
    stageCounts,
    monthlyData,
    marketJobs,
    marketLoading,
    refreshMarketJobs,
    addApplication,
  } = useApplications()

  const upcoming = applications
    .filter(
      (app) =>
        app.interviewDate &&
        ['Interviewing', 'Interview Scheduled'].includes(app.status),
    )
    .sort((a, b) => new Date(a.interviewDate) - new Date(b.interviewDate))
    .slice(0, 3)

  const handleQuickAdd = (job) => {
    addApplication({
      ...job,
      id: undefined,
      appliedDate: new Date().toISOString().slice(0, 10),
    })
  }

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <p className="eyebrow">Dashboard</p>
          <h1>Smart overview of your search</h1>
          <p className="muted">Keep tabs on applications, interviews, and offers at a glance.</p>
        </div>
        <button type="button" className="ghost-btn" onClick={refreshMarketJobs}>
          Refresh mock API leads
        </button>
      </div>

      <div className="grid stats-grid">
        <StatCard title="Total applications" value={stats.total} icon={<FaBriefcase />} />
        <StatCard
          title="Interviewing"
          value={stats.interviewing}
          icon={<FaCalendarCheck />}
          accent="#22c55e"
          subtitle="Includes scheduled interviews"
        />
        <StatCard
          title="Offers"
          value={stats.offers}
          icon={<FaHandshake />}
          accent="#f97316"
        />
        <StatCard
          title="Rejections"
          value={stats.rejections}
          icon={<FaTimesCircle />}
          accent="#ef4444"
        />
      </div>

      <div className="grid two-col">
        <StagePieChart counts={stageCounts} />
        <MonthlyTrendChart data={monthlyData} />
      </div>

      <div className="grid two-col">
        <div className="panel">
          <div className="panel-header">
            <p className="panel-title">Upcoming interviews</p>
          </div>
          {upcoming.length ? (
            <ul className="simple-list">
              {upcoming.map((item) => (
                <li key={item.id}>
                  <div>
                    <p className="job-role">{item.role}</p>
                    <p className="job-company">{item.company}</p>
                  </div>
                  <span className="badge">{item.interviewDate}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="muted">No interviews scheduled yet.</p>
          )}
        </div>

        <div className="panel">
          <div className="panel-header">
            <p className="panel-title">Mock API leads (dummyjson.com)</p>
            {marketLoading && <Loader label="Fetching..." />}
          </div>
          <div className="lead-list">
            {marketJobs.map((job) => (
              <div key={job.id} className="lead-card">
                <div>
                  <p className="job-company">{job.company}</p>
                  <p className="job-role">{job.role}</p>
                  <p className="muted">{job.notes}</p>
                </div>
                <div className="lead-meta">
                  <span>{formatCurrency(job.salary)}</span>
                  <button type="button" className="secondary-btn" onClick={() => handleQuickAdd(job)}>
                    Save to tracker
                  </button>
                </div>
              </div>
            ))}
            {!marketJobs.length && !marketLoading && (
              <p className="muted">No leads yet. Try refreshing.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
