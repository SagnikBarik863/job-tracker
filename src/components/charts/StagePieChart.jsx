import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'

const colors = ['#6366f1', '#22c55e', '#f97316', '#ef4444']

const StagePieChart = ({ counts }) => {
  const entries = Object.entries(counts || {}).map(([name, value], idx) => ({
    name,
    value,
    fill: colors[idx % colors.length],
  }))

  return (
    <div className="chart-card">
      <p className="chart-title">Stage distribution</p>
      <ResponsiveContainer width="100%" height={260}>
        <PieChart>
          <Pie
            data={entries}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={90}
            label
          >
            {entries.map((entry, index) => (
              <Cell key={entry.name} fill={entry.fill} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}

export default StagePieChart
