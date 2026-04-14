function SearchBar({ onSearchChange }) {
  return (
    <div className="search-bar">
      <input 
        type="text" 
        placeholder="Search name or company..." 
        onChange={(e) => onSearchChange(e.target.value)} 
      />
    </div>
  );
}

export default SearchBar;