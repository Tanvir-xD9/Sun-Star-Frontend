import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import Categories from "../pages/Categories/Categories";
import AdminDashboard from "../pages/Dashboard/AdminDashboard";
import ModeratorDashboard from "../pages/Dashboard/ModeratorDashboard";
import ReporterDashboard from "../pages/Dashboard/ReporterDashboard";
import AccessDenied from "../pages/Landing/AccessDenied";
import NotFound from "../pages/Landing/NotFound";
import PublishVideos from "../pages/PubishVideos/PublishVideos";
import Settings from "../pages/Settings/Settings";
import Users from "../pages/Users/Users";
import AdminProducts from "../pages/Products/AdminProducts";
import CreateProduct from "../pages/Products/CreateProduct";
import Shop from "../pages/Shop/Shop";
import ProductDetail from "../pages/Shop/ProductDetail";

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
    path: "/product/:slug",
    element: ProductDetail,
  },
  {
    path: "/login",
    element: Login,
  },
  {
    path: "/register",
    element: Register,
  },
];

const Empty = () => <div></div>;

export const protectedRoutes = [
  { path: "/dashboard/ADMIN", element: () => <AdminDashboard /> },
  { path: "/dashboard/MODERATOR", element: () => <ModeratorDashboard /> },
  { path: "/dashboard/REPORTER", element: () => <ReporterDashboard /> },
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
