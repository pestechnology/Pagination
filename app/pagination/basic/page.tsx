"use client";

import { useState } from "react";
import Pagination from "../../../components/pagination";


export default function BasicPagination() {

  // Dummy data (50 items)
  const items = Array.from({ length: 50 }, (_, i) => `Item ${i + 1}`);

  const itemsPerPage = 10;
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(items.length / itemsPerPage);

  // Calculate which items to show
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = items.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div style={{ padding: "40px" }}>
      <h2>Basic Pagination</h2>

      {/* Display Items */}
      <ul>
        {currentItems.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

      {/* Pagination Buttons */}
      {/* <div style={{ marginTop: "20px" }}>
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i}
            onClick={() => setCurrentPage(i + 1)}
            style={{
              margin: "5px",
              padding: "8px 12px",
              background: currentPage === i + 1 ? "#444" : "#ddd",
              color: currentPage === i + 1 ? "white" : "black",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer"
            }}
          >
            {i + 1}
          </button>
        ))}
      </div> */}
      <Pagination
  totalPages={totalPages}
  currentPage={currentPage}
  onPageChange={setCurrentPage}/>
    </div>
  );
}
