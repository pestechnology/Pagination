type Props = {
  totalPages: number;
  currentPage: number;
  onPageChange: (page: number) => void;
};

export default function Pagination({
  totalPages,
  currentPage,
  onPageChange
}: Props) {

  return (
    <div style={{ marginTop: "20px" }}>
      {Array.from({ length: totalPages }, (_, i) => (
        <button
          key={i}
          onClick={() => onPageChange(i + 1)}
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
    </div>
  );
}
