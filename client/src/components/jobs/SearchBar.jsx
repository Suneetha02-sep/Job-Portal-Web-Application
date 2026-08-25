function SearchBar({ search, setSearch }) {
  return (
    <input
      type="text"
      placeholder="Search jobs by title or company..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="search-bar"
    />
  );
}

export default SearchBar;