"use client";

import { useState } from "react";

export default function DotsPagination() {

  const items = Array.from({ length: 120 }, (_, i) => `Item ${i + 1}`);
  const itemsPerPage = 10;

  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(items.length / itemsPerPage);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = items.slice(startIndex, startIndex + itemsPerPage);

  // Logic to show limited page numbers with dots
  const getPages = () => {
    const pages: (number | string)[] = [];

    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      if (currentPage <= 4) {
        pages.push(1, 2, 3, 4, 5, "...", totalPages);
      } else if (currentPage >= totalPages - 3) {
        pages.push(1, "...", totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages);
      } else {
        pages.push(1, "...", currentPage - 1, currentPage, currentPage + 1, "...", totalPages);
      }
    }

    return pages;
  };

  return (
    <div style={{ padding: "40px" }}>
      <h2>Dots Pagination</h2>

      <ul>
        {currentItems.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>

      <div style={{ marginTop: "20px" }}>

        <button
          onClick={() => setCurrentPage(p => Math.max(p - 1, 1))}
          disabled={currentPage === 1}
        >
          Prev
        </button>

        {getPages().map((page, index) => (
          <span key={index} style={{ margin: "0 6px" }}>
            {page === "..." ? (
              "..."
            ) : (
              <button
                onClick={() => setCurrentPage(page as number)}
                style={{
                  fontWeight: currentPage === page ? "bold" : "normal"
                }}
              >
                {page}
              </button>
            )}
          </span>
        ))}

        <button
          onClick={() => setCurrentPage(p => Math.min(p + 1, totalPages))}
          disabled={currentPage === totalPages}
        >
          Next
        </button>

      </div>
    </div>
  );
}
