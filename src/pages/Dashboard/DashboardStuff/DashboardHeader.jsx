import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../../../store/authStore";

const DashboardHeader = () => {
  const authUser = useAuthStore();
  const navigate = useNavigate();
  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
      <div>
        <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">
          Sunstar Store Dashboard
        </h1>

        <p className="text-gray-500 dark:text-gray-400 mt-1 text-sm">
          Welcome back, <span className="font-semibold text-blue-600 dark:text-blue-400">{authUser?.authUser?.name || "Merchant"}</span>!
        </p>
      </div>

      <div className="flex items-center gap-3">
        <button
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-medium shadow-sm transition flex items-center gap-2 text-sm"
          onClick={() => navigate("/dashboard/products/create")}
        >
          <span>+</span> Add Product
        </button>
      </div>
    </div>
  );
};

export default DashboardHeader;
