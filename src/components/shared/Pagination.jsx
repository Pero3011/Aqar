import { ChevronLeft, ChevronRight } from "lucide-react";

/**
 * Builds a compact list of page numbers with "..." ellipsis when needed.
 */
function getPageNumbers(currentPage, totalPages) {
  if (totalPages <= 5) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  if (currentPage <= 3) {
    return [1, 2, 3, "...", totalPages];
  }

  if (currentPage >= totalPages - 2) {
    return [1, "...", totalPages - 2, totalPages - 1, totalPages];
  }

  return [1, "...", currentPage, "...", totalPages];
}

/**
 * Reusable pagination bar for tables and card lists.
 */
function Pagination({
  currentPage = 1,
  totalItems = 0,
  perPage = 10,
  itemLabel = "items",
  onPageChange,
  onPerPageChange,
  perPageOptions = [8, 10, 20, 50],
}) {
  const totalPages = Math.max(1, Math.ceil(totalItems / perPage));
  const startItem = totalItems === 0 ? 0 : (currentPage - 1) * perPage + 1;
  const endItem = Math.min(currentPage * perPage, totalItems);
  const pages = getPageNumbers(currentPage, totalPages);

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-5 py-4 border-t border-gray-100 bg-white">
      {/* Left: Item range + Per-page selector */}
      <div className="flex flex-wrap items-center gap-4 text-xs text-subText">
        <p>
          Showing <span className="font-bold text-primary">{startItem}</span> to{" "}
          <span className="font-bold text-primary">{endItem}</span> of{" "}
          <span className="font-bold text-primary">{totalItems}</span>{" "}
          {itemLabel}
        </p>

        {onPerPageChange && (
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider">
              Per Page:
            </span>
            <select
              aria-label="Items per page"
              value={perPage}
              onChange={(e) => onPerPageChange(Number(e.target.value))}
              className="bg-bgLight text-primary font-semibold px-2.5 py-1.5 rounded-lg outline-none cursor-pointer"
            >
              {perPageOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Right: Page buttons */}
      <div className="flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          disabled={currentPage === 1}
          onClick={() => onPageChange?.(currentPage - 1)}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-gray-200 text-xs font-semibold text-subText hover:bg-neutral disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          <ChevronLeft size={14} />
          <span>Prev</span>
        </button>

        {pages.map((page, index) =>
          page === "..." ? (
            <span
              key={`ellipsis-${index}`}
              className="px-2 py-1 text-xs font-semibold text-subText"
            >
              ...
            </span>
          ) : (
            <button
              key={page}
              type="button"
              onClick={() => onPageChange?.(page)}
              className={`min-w-8 h-8 px-2 rounded-lg text-xs font-semibold transition-colors ${
                currentPage === page
                  ? "bg-primary text-white"
                  : "border border-gray-200 text-primary hover:bg-neutral"
              }`}
            >
              {page}
            </button>
          ),
        )}

        <button
          type="button"
          disabled={currentPage === totalPages}
          onClick={() => onPageChange?.(currentPage + 1)}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-gray-200 text-xs font-semibold text-primary hover:bg-neutral disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          <span>Next</span>
          <ChevronRight size={14} />
        </button>
      </div>
    </div>
  );
}

export default Pagination;
