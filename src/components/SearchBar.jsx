import { FaSearch } from 'react-icons/fa'

const SearchBar = ({ value, onChange, placeholder = 'Search by company or role' }) => (
  <div className="search-bar">
    <FaSearch />
    <input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      type="search"
    />
  </div>
)

export default SearchBar
