import { FaFolderPlus, FaBoxOpen, FaStore } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const QuickActions = () => {
   const navigate = useNavigate();
  const actions = [
    {
      title: "Add New Product",
      icon: <FaBoxOpen />,
      path: "/dashboard/products/create",
    },
    {
      title: "Manage Categories",
      icon: <FaFolderPlus />,
      path: "/dashboard/categories",
    },
    {
      title: "View Storefront",
      icon: <FaStore />,
      path: "/shop",
      newTab: true,
    },
  ];

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 p-5">
      <h2 className="text-lg font-bold mb-4 text-gray-800 dark:text-white">Quick Actions</h2>

      <div className="space-y-3">
        {actions.map((item, index) => (
          <button
            key={index}
            className="w-full flex items-center gap-3 bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-lg font-medium text-sm transition shadow-sm"
            onClick={() =>
              item.newTab ? window.open(item.path, "_blank") : navigate(item.path)
            }
          >
            <span className="text-lg">{item.icon}</span>
            {item.title}
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;
