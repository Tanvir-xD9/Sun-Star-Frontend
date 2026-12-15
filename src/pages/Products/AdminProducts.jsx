import { useEffect, useState } from "react";
import { FiEdit, FiPlus, FiTrash } from "react-icons/fi";
import DataTable from "../../components/DataTable";
import useProducts from "../../hooks/useProducts";
import { usePaginationStore } from "../../store/paginationStore";
import { formatDate } from "../../utils/dateConverter";
import { getImageUrl } from "../../utils/getImageUrl";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import CreateProduct from "./CreateProduct";
import { useLocation, useNavigate } from "react-router-dom";

const AdminProducts = () => {
  const { fetchProducts, deleteProduct } = useProducts();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const { page, limit, search, setTotalData } = usePaginationStore();

  const location = useLocation();
  const navigate = useNavigate();
  const isCreateRoute = location.pathname.endsWith("/create");
  // /dashboard/products/create opens the list with the Add Product form already open.
  const [openModal, setOpenModal] = useState(isCreateRoute);

  const handleSetOpen = (value) => {
    setOpenModal(value);
    if (!value && isCreateRoute) navigate("/dashboard/products", { replace: true });
  };
  const [selectedProduct, setSelectedProduct] = useState(null);

  const HEADER_CONFIG = {
    title: "Products Management",
    searchPlaceholder: "Search by title, SKU, or description...",
  };

  const TABLE_HEAD = [
    "SL",
    "Product",
    "Category",
    "Price",
    "Sale Price",
    "Stock",
    "Status",
    "Created At",
    "Action",
  ];

  const COLUMN_MAPPING = {
    Product: "productDisplay",
    Category: "categoryName",
    Price: "formattedPrice",
    "Sale Price": "formattedDiscountPrice",
    Stock: "stockBadge",
    Status: "status",
    "Created At": "createdAt",
  };

  const ACTION_BUTTONS = [
    {
      label: "Edit",
      icon: (
        <FiEdit className="w-5 h-5 text-emerald-600 hover:text-emerald-700 transition" />
      ),
      show: () => true,
      onClick: (row) => {
        setSelectedProduct(row);
        setOpenModal(true);
      },
    },
    {
      label: "Delete",
      icon: (
        <FiTrash className="w-5 h-5 text-red-600 hover:text-red-700 transition" />
      ),
      show: () => true,
      onClick: (row) => handleDeleteProduct(row.id, row.title),
    },
  ];

  const loadProducts = async () => {
    setLoading(true);

    const res = await fetchProducts({
      page,
      limit,
      search,
    });

    if (res?.success) {
      const { products: items, total } = res.data;

      const formatted = items.map((item) => ({
        ...item,
        productDisplay: (
          <div className="flex items-center gap-3">
            {item.thumbnail ? (
              <img
                src={getImageUrl(item.thumbnail)}
                alt={item.title}
                className="w-10 h-10 rounded-lg object-cover border border-gray-200 dark:border-slate-700 bg-gray-50 shrink-0"
              />
            ) : (
              <div className="w-10 h-10 rounded-lg bg-gray-100 dark:bg-slate-700 flex items-center justify-center text-gray-400 text-[10px] font-bold shrink-0">
                SUN
              </div>
            )}
            <div className="min-w-0">
              <div className="font-semibold text-gray-800 dark:text-white truncate max-w-xs text-sm">
                {item.title}
              </div>
              <div className="text-[11px] text-gray-400">
                {item.sku || `ID: #${item.id}`}
              </div>
            </div>
          </div>
        ),
        categoryName: (
          <span className="inline-block bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300 px-2.5 py-0.5 rounded-full text-xs font-medium">
            {item.category?.name || "Uncategorized"}
          </span>
        ),
        formattedPrice: `৳${item.price?.toFixed(2) || "0.00"}`,
        formattedDiscountPrice: item.discountPrice ? (
          <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
            ৳{item.discountPrice?.toFixed(2)}
          </span>
        ) : (
          <span className="text-gray-400">-</span>
        ),
        stockBadge: (
          <span
            className={`inline-block px-2.5 py-0.5 rounded text-xs font-semibold ${
              item.stock > 0
                ? "bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300"
                : "bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300"
            }`}
          >
            {item.stock > 0 ? `${item.stock} in stock` : "Out of stock"}
          </span>
        ),
        status: (
          <span
            className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${
              item.isActive
                ? "bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-300"
                : "bg-gray-100 dark:bg-slate-700 text-gray-500"
            }`}
          >
            {item.isActive ? "Active" : "Inactive"}
          </span>
        ),
        createdAt: formatDate(item.createdAt),
      }));

      setProducts(formatted);
      setTotalData(total);
    }

    setLoading(false);
  };

  useEffect(() => {
    loadProducts();
  }, [page, limit, search]);

  const handleDeleteProduct = async (id, title) => {
    const result = await Swal.fire({
      title: "Delete Product?",
      text: `Are you sure you want to delete "${title || "this product"}"? This action cannot be undone.`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc2626",
      cancelButtonColor: "#6b7280",
      confirmButtonText: "Delete",
    });

    if (!result.isConfirmed) return;

    const res = await deleteProduct(id);

    if (res?.success) {
      toast.success("Product deleted successfully");
      loadProducts();
    } else {
      toast.error(res?.message || "Failed to delete product");
    }
  };

  const handleCreate = () => {
    setSelectedProduct(null);
    setOpenModal(true);
  };

  return (
    <div className="space-y-4">
      {/* Top action header */}
      <div className="flex justify-end">
        <button
          onClick={handleCreate}
          className="flex items-center gap-2 py-2 px-4 border border-blue-200 bg-white dark:bg-slate-800 text-gray-700 dark:text-white rounded-md hover:bg-blue-50 dark:hover:bg-slate-700 transition shadow-sm"
        >
          <FiPlus className="text-blue-600 text-lg" />
          <span className="text-sm font-medium">Add New Product</span>
        </button>
      </div>

      {/* DataTable */}
      <DataTable
        headerConfig={HEADER_CONFIG}
        tableHead={TABLE_HEAD}
        tableData={products}
        loading={loading}
        columnMapping={COLUMN_MAPPING}
        actionButtonsConfig={ACTION_BUTTONS}
      />

      {/* Popup Modal matching CreateCategory */}
      <CreateProduct
        open={openModal}
        setOpen={handleSetOpen}
        selectedProduct={selectedProduct}
        onSuccess={loadProducts}
      />
    </div>
  );
};

export default AdminProducts;
