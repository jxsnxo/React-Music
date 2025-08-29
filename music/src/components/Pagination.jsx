export default function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  const handlePageClick = (page) => {
    if (page !== currentPage && page >= 1 && page <= totalPages) {
      onPageChange(page);
    }
  };

  return (
    <nav className="pagination is-flex is-justify-content-space-between mt-5" role="navigation" aria-label="pagination">
      {/* Numéros de pages à gauche */}
      <div className="pagination-numbers">
        <ul className="pagination-list">
          {Array.from({ length: totalPages }, (_, i) => {
            const page = i + 1;
            return (
              <li key={page}>
                <button
                  className={`pagination-link button is-normal ${currentPage === page ? "is-current" : ""}`}
                  onClick={() => handlePageClick(page)}
                  aria-current={currentPage === page ? "page" : undefined}
                >
                  {page}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Flèches à droite */}
      <div className="pagination-arrows">
        <button
          className="button is-normal mr-2"
          onClick={() => handlePageClick(currentPage - 1)}
          disabled={currentPage === 1}
        >
          &lt;
        </button>
        <button
          className="button is-normal"
          onClick={() => handlePageClick(currentPage + 1)}
          disabled={currentPage === totalPages}
        >
          &gt;
        </button>
      </div>
    </nav>
  );
}
