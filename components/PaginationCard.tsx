import Link from "next/link";

type Props = {
  title: string;
  description: string;
  href: string;
};

export default function PaginationCard({ title, description, href }: Props) {
  return (
    <Link href={href} style={{ textDecoration: "none", color: "inherit" }}>
      <div style={{
        border: "1px solid #ddd",
        padding: "20px",
        borderRadius: "10px",
        width: "250px",
        cursor: "pointer",
        boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
        transition: "transform 0.2s"
      }}>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </Link>
  );
}
