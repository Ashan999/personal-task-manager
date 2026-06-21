// Filter button component

function FilterButtons({ currentFilter, onFilterChange }) {
  // Filter options
  const filters = ['All', 'Completed', 'Pending']

  return (
    <div className="flex gap-2 mb-4">
      {/* Create buttons from filter list */}
      {filters.map((filter) => (
        <button
          key={filter}
          // Change selected filter
          onClick={() => onFilterChange(filter)}
          className={`px-4 py-1.5 rounded-md text-sm font-medium border transition-colors ${
            currentFilter === filter
              ? 'bg-blue-700 text-white border-blue-700'
              : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-100'
          }`}
        >
          {filter}
        </button>
      ))}
    </div>
  )
}

export default FilterButtons