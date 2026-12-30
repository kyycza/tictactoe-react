export default function Pagination({ page, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  return (
    <nav className="pagination" aria-label="Pages">
      <button type="button" className="btn btn-chip" disabled={page === 0} onClick={() => onPageChange(page - 1)}>
        PREV
      </button>
      <span>
        Page {page + 1} of {totalPages}
      </span>
      <button
        type="button"
        className="btn btn-chip"
        disabled={page + 1 >= totalPages}
        onClick={() => onPageChange(page + 1)}
      >
        NEXT
      </button>
    </nav>
  );
}
