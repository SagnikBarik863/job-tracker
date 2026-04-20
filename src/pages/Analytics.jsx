import useApplications from '../hooks/useApplications'
import StagePieChart from '../components/charts/StagePieChart'
import MonthlyTrendChart from '../components/charts/MonthlyTrendChart'
import { formatCurrency, statusOptions } from '../utils/helpers'

const Analytics = () => {
  const { applications, stageCounts, monthlyData } = useApplications()

  const topPaying = [...applications]
    .filter((a) => a.salary)
    .sort((a, b) => b.salary - a.salary)
    .slice(0, 4)

  const averages = statusOptions.map((status) => {
    const subset = applications.filter((a) => a.status === status && a.salary)
    const avg =
      subset.reduce((sum, item) => sum + item.salary, 0) /
      (subset.length || 1)
    return { status, avg: Math.round(avg) || 0 }
  })

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <p className="eyebrow">Analytics</p>
          <h1>Pipeline intelligence</h1>
          <p className="muted">Charts for stages, monthly pace, and salary signals.</p>
        </div>
      </div>

      <div className="grid two-col">
        <StagePieChart counts={stageCounts} />
        <MonthlyTrendChart data={monthlyData} />
      </div>

      <div className="panel">
        <div className="panel-header">
          <p className="panel-title">Top paying roles</p>
        </div>
        <div className="simple-list">
          {topPaying.length ? (
            topPaying.map((job) => (
              <div key={job.id} className="list-row">
                <div>
                  <p className="job-role">{job.role}</p>
                  <p className="job-company">{job.company}</p>
                </div>
                <span className="badge">{formatCurrency(job.salary)}</span>
              </div>
            ))
          ) : (
            <p className="muted">Add salaries to see trends.</p>
          )}
        </div>
      </div>

      <div className="panel">
        <div className="panel-header">
          <p className="panel-title">Average salary by stage</p>
        </div>
        <div className="pill-row">
          {averages.map((item) => (
            <div key={item.status} className="pill">
              <p className="pill-title">{item.status}</p>
              <p className="pill-value">{formatCurrency(item.avg)}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Analytics
