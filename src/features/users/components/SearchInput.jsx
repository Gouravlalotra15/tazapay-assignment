function SearchInput({ value, onChange }) {
  return (
    <div className="search-field">
      <span>Search users</span>
      <input
        type="search"
        placeholder="Search by name..."
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  )
}

export default SearchInput
