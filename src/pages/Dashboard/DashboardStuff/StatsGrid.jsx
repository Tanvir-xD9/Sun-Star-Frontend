import { useNavigate } from "react-router-dom";
import StatCard from "./StatCard";

const StatsGrid = ({ cards }) => {
  const navigate = useNavigate();

  if (!cards) return null;

  const stats = [
    {
      title: "Total Products",
      value: cards.totalProducts ?? cards.totalNews ?? 0,
      path: "/dashboard/products",
    },
    {
      title: "Active Products",
      value: cards.activeProducts ?? cards.publishedNews ?? 0,
      path: "/dashboard/products",
    },
    {
      title: "Featured Items",
      value: cards.featuredProducts ?? cards.featuredNews ?? 0,
      path: "/dashboard/products",
    },
    {
      title: "Categories",
      value: cards.totalCategories ?? 0,
      path: "/dashboard/categories",
    },
    {
      title: "Total Stock",
      value: cards.totalStock ?? cards.totalViews ?? 0,
      path: "/dashboard/products",
    },
  ];

  return (
    <div
      className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5"
     
    >
      {stats.map((item, index) => (
        
        <StatCard
          key={index}
          {...item}
          onClick={() => navigate(item.path)}
         />
      ))}
    </div>
  );
};

export default StatsGrid;
