import PaginationCard from "../components/PaginationCard";

export default function Home() {

  const paginationTypes = [
  {
    title: "Basic Pagination",
    description: "Simple numbered page navigation",
    href: "/pagination/basic"
  },
  {
    title: "Next / Previous",
    description: "Navigate using Next and Prev buttons",
    href: "/pagination/next-prev"
  },
  {
    title: "First & Last",
    description: "Jump to first and last page quickly",
    href: "/pagination/first-last"
  },
  {
    title: "Dots Pagination",
    description: "Limited pages with dots style",
    href: "/pagination/dots"
  },
  {
    title: "Infinite Scroll",
    description: "Auto loading items while scrolling",
    href: "/pagination/infinite"
  }

];


  return (
    <main style={{ padding: "40px" }}>
      <h1>Pagination Showcase</h1>
      <p>
        This project demonstrates different types of pagination using Next.js 
        and reusable components with props.
      </p>

      <div style={{
        display: "flex",
        gap: "20px",
        flexWrap: "wrap",
        marginTop: "30px"
      }}>
        {paginationTypes.map((item, index) => (
  <PaginationCard
    key={index}
    title={item.title}
    description={item.description}
    href={item.href}
  />
))}

      </div>
    </main>
  );
}
