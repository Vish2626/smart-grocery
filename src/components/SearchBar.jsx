// Search box: filters the list as the user types
function SearchBar({ search, setSearch }) {
  return (
    <div className="card">
      <input
        type="text"
        className="search-input"
        placeholder="🔍 Search items by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  );
}

export default SearchBar;
