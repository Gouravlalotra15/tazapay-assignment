function Pagination({ page, hasUsers, loading, onPageChange }) {
  return (
    <div className="pagination">
      <button
        type="button"
        onClick={() => onPageChange(page - 1)}
        disabled={!hasUsers || page === 1 || loading}
      >
        Previous
      </button>
      <span>Page {page}</span>
      <button
        type="button"
        onClick={() => onPageChange(page + 1)}
        disabled={!hasUsers || loading}
      >
        Next
      </button>
    </div>
  )
}

export default Pagination
