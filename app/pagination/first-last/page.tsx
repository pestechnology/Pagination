"use client";

import { useState } from "react";

export default function FirstLastPagination() {

  const items = Array.from({ length: 40 }, (_, i) => `Item ${i + 1}`);
  const itemsPerPage = 8;

  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(items.length / itemsPerPage);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = items.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div style={{ padding: "40px" }}>
      <h2>First & Last Pagination</h2>

      <ul>
        {currentItems.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

      <div style={{ marginTop: "20px" }}>
        <button 
          onClick={() => setCurrentPage(1)} 
          disabled={currentPage === 1}
        >
          First
        </button>

        <button 
          onClick={() => setCurrentPage(p => Math.max(p - 1, 1))}
          disabled={currentPage === 1}
          style={{ marginLeft: "10px" }}
        >
          Prev
        </button>

        <span style={{ margin: "0 15px" }}>
          Page {currentPage} of {totalPages}
        </span>

        <button 
          onClick={() => setCurrentPage(p => Math.min(p + 1, totalPages))}
          disabled={currentPage === totalPages}
          style={{ marginRight: "10px" }}
        >
          Next
        </button>

        <button 
          onClick={() => setCurrentPage(totalPages)} 
          disabled={currentPage === totalPages}
        >
          Last
        </button>
      </div>
    </div>
  );
}
