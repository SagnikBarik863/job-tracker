import { motion } from 'framer-motion'

const StatCard = ({ title, value, subtitle, icon, accent = 'var(--primary)' }) => (
  <motion.div
    className="stat-card"
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.35 }}
  >
    <div className="stat-icon" style={{ background: accent }}>
      {icon}
    </div>
    <div>
      <p className="stat-title">{title}</p>
      <p className="stat-value">{value}</p>
      {subtitle && <p className="stat-sub">{subtitle}</p>}
    </div>
  </motion.div>
)

export default StatCard
