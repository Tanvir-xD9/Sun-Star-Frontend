import Login from "../pages/auth/Login";
import Categories from "../pages/Categories/Categories";
import AdminDashboard from "../pages/Dashboard/AdminDashboard";
import AccessDenied from "../pages/Landing/AccessDenied";
import NotFound from "../pages/Landing/NotFound";
import PublishVideos from "../pages/PubishVideos/PublishVideos";
import Settings from "../pages/Settings/Settings";
import Users from "../pages/Users/Users";
import AdminProducts from "../pages/Products/AdminProducts";
import CreateProduct from "../pages/Products/CreateProduct";
import Shop from "../pages/Shop/Shop";
import ProductDetail from "../pages/Shop/ProductDetail";
import CategoryProducts from "../pages/Shop/CategoryProducts";
import Video from "../pages/Landing/Videos/Video";

export const publicRoutes = [
  {
    path: "/",
    element: Shop,
  },
  {
    path: "/shop",
    element: Shop,
  },
  {
    path: "/category/:slug",
    element: CategoryProducts,
  },
  {
    path: "/product/:slug",
    element: ProductDetail,
  },
  {
    path: "/videos",
    element: Video,
  },
  {
    path: "/sunstar-admin",
    element: Login,
  },
];

const Empty = () => <div></div>;

export const protectedRoutes = [
  { path: "/dashboard/ADMIN", element: () => <AdminDashboard /> },
  { path: "/dashboard/products", element: () => <AdminProducts /> },
  { path: "/dashboard/products/create", element: () => <CreateProduct /> },
  { path: "/dashboard/categories", element: () => <Categories /> },
  { path: "/dashboard/videos", element: () => <PublishVideos /> },
  { path: "/dashboard/users", element: () => <Users /> },
];

export const errorRoutes = [
  {
    path: "/unauthorized",
    element: AccessDenied,
  },
  {
    path: "*",
    element: NotFound,
  },
];
