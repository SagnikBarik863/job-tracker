const Loader = ({ label = 'Loading...' }) => (
  <div className="loader">
    <div className="dot" />
    <div className="dot" />
    <div className="dot" />
    <span>{label}</span>
  </div>
)

export default Loader
