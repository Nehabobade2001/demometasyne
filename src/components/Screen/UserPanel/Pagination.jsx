import React from 'react';
import { MdChevronLeft, MdChevronRight } from 'react-icons/md';

const generatePaginationRange = (currentPage, totalPages) => {
  if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
  if (currentPage <= 4) return [1, 2, 3, 4, 5, '...', totalPages];
  if (currentPage >= totalPages - 3) return [1, '...', totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
  return [1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages];
};

const Pagination = ({ totalPages, currentPage, onPageChange }) => {
  const range = generatePaginationRange(currentPage, totalPages);

  const btnBase = {
    width: 36, height: 36, borderRadius: 8,
    display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: "0.8rem", fontWeight: 600, cursor: "pointer",
    transition: "all .2s ease", border: "1px solid rgba(212,175,55,.2)",
    background: "rgba(212,175,55,.05)", color: "rgba(240,234,216,.6)",
  };

  const btnActive = {
    ...btnBase,
    background: "linear-gradient(135deg, #b78f1c, #D4AF37)",
    border: "1px solid #D4AF37",
    color: "#020B1E",
    boxShadow: "0 2px 12px rgba(212,175,55,.3)",
  };

  const btnDisabled = {
    ...btnBase,
    opacity: 0.3, cursor: "not-allowed",
  };

  return (
    <div className="flex items-center gap-1.5">
      <button
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
        style={currentPage === 1 ? btnDisabled : btnBase}
        onMouseEnter={e => { if (currentPage !== 1) { e.currentTarget.style.borderColor = "rgba(212,175,55,.5)"; e.currentTarget.style.color = "#D4AF37"; } }}
        onMouseLeave={e => { if (currentPage !== 1) { e.currentTarget.style.borderColor = "rgba(212,175,55,.2)"; e.currentTarget.style.color = "rgba(240,234,216,.6)"; } }}
      >
        <MdChevronLeft size={18} />
      </button>

      {range.map((page, i) =>
        typeof page === 'string' ? (
          <span key={`e-${i}`} style={{ color: "rgba(212,175,55,.4)", width: 28, textAlign: "center", fontSize: ".8rem" }}>…</span>
        ) : (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            style={currentPage === page ? btnActive : btnBase}
            onMouseEnter={e => { if (currentPage !== page) { e.currentTarget.style.borderColor = "rgba(212,175,55,.45)"; e.currentTarget.style.color = "#D4AF37"; } }}
            onMouseLeave={e => { if (currentPage !== page) { e.currentTarget.style.borderColor = "rgba(212,175,55,.2)"; e.currentTarget.style.color = "rgba(240,234,216,.6)"; } }}
          >
            {page}
          </button>
        )
      )}

      <button
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        style={currentPage === totalPages ? btnDisabled : btnBase}
        onMouseEnter={e => { if (currentPage !== totalPages) { e.currentTarget.style.borderColor = "rgba(212,175,55,.5)"; e.currentTarget.style.color = "#D4AF37"; } }}
        onMouseLeave={e => { if (currentPage !== totalPages) { e.currentTarget.style.borderColor = "rgba(212,175,55,.2)"; e.currentTarget.style.color = "rgba(240,234,216,.6)"; } }}
      >
        <MdChevronRight size={18} />
      </button>
    </div>
  );
};

export default Pagination;
