import { NavLink, useLocation } from 'react-router-dom'
import { FaChartPie, FaClipboardList, FaPlusCircle, FaChartBar } from 'react-icons/fa'
import { motion } from 'framer-motion'

const links = [
  { to: '/dashboard', label: 'Dashboard', icon: <FaChartPie /> },
  { to: '/applications', label: 'Applications', icon: <FaClipboardList /> },
  { to: '/applications/new', label: 'Add', icon: <FaPlusCircle /> },
  { to: '/analytics', label: 'Analytics', icon: <FaChartBar /> },
]

const Navbar = () => {
  const location = useLocation()
  return (
    <motion.nav
      className="nav-shell"
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="brand">
        <div className="brand-mark">SJ</div>
        <div>
          <p className="brand-title">Smart Job Tracker</p>
          <p className="brand-sub">Stay on top of every application</p>
        </div>
      </div>
      <div className="nav-links">
        {links.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `nav-link ${isActive ? 'nav-link--active' : ''}`
            }
          >
            {item.icon}
            <span>{item.label}</span>
            {location.pathname === item.to && (
              <motion.div
                layoutId="nav-highlight"
                className="nav-highlight"
                transition={{ type: 'spring', stiffness: 450, damping: 30 }}
              />
            )}
          </NavLink>
        ))}
      </div>
    </motion.nav>
  )
}

export default Navbar
