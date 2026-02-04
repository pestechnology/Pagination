"use client";

import { useEffect, useState } from "react";

export default function InfinitePagination() {

  const allItems = Array.from({ length: 200 }, (_, i) => `Item ${i + 1}`);

  const itemsPerLoad = 20;

  const [visibleCount, setVisibleCount] = useState(itemsPerLoad);

  const visibleItems = allItems.slice(0, visibleCount);

  useEffect(() => {

    const handleScroll = () => {

      const scrollTop = window.scrollY;
      const windowHeight = window.innerHeight;
      const fullHeight = document.documentElement.scrollHeight;

      if (scrollTop + windowHeight >= fullHeight - 50) {
        setVisibleCount(prev =>
          Math.min(prev + itemsPerLoad, allItems.length)
        );
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);

  }, []);

  return (
    <div style={{ padding: "40px", minHeight: "150vh" }}>
      <h2>Infinite Scroll Pagination</h2>

      <ul>
        {visibleItems.map((item, i) => (
          <li key={i} style={{ padding: "8px 0" }}>
            {item}
          </li>
        ))}
      </ul>

      {visibleCount < allItems.length && (
        <p style={{ textAlign: "center", margin: "20px" }}>
          Loading more...
        </p>
      )}
    </div>
  );
}
