import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

const MonthlyTrendChart = ({ data }) => (
  <div className="chart-card">
    <p className="chart-title">Monthly applications</p>
    <ResponsiveContainer width="100%" height={260}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
        <XAxis dataKey="label" />
        <YAxis allowDecimals={false} />
        <Tooltip />
        <Line type="monotone" dataKey="total" stroke="#6366f1" strokeWidth={3} />
      </LineChart>
    </ResponsiveContainer>
  </div>
)

export default MonthlyTrendChart
