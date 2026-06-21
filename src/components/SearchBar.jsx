function SearchBar({ searchTerm, onSearchChange }) {
  return (
    <input
      type="text"
      placeholder="Search tasks by title..."
      value={searchTerm}
      onChange={(e) => onSearchChange(e.target.value)}
      className="w-full border border-gray-300 rounded-md px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
  )
}

export default SearchBar
