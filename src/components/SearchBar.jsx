function SearchBar({ searchTerm, onSearchTermChange }) {
  return (
    <div className="search-bar bg-gray-50 p-4 rounded shadow-md mb-4 flex items-center gap-2">
      <label className="sr-only" htmlFor="resource-search">Search resources by title</label>
      <input
        id="resource-search"
        type="search"
        placeholder="Search resource titles..."
        value={searchTerm}
        onChange={(event) => onSearchTermChange(event.target.value)}
        className="w-full rounded border border-gray-300 bg-white px-3 py-2 text-black outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
      />
   
    </div>
  );
}

export default SearchBar;