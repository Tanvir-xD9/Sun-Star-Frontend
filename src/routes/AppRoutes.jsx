import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import "react-toastify/dist/ReactToastify.css";

import { useAuthStore } from "../store/authStore";
import Layout from "../layout/Main";
import PageLoader from "../components/PageLoader";
import {
  publicRoutes,
  protectedRoutes,
  errorRoutes,
} from "../config/routeConfig";

const ProtectedRoute = ({ children }) => {
  const { isLoggedIn, authUser } = useAuthStore();
  if (!isLoggedIn || authUser?.role !== "ADMIN") {
    return <Navigate to="/sunstar-admin" replace />;
  }
  return children;
};

const AppRoutes = () => {
  const { isLoggedIn, authUser } = useAuthStore();

  return (
    <Router>
      <Routes>
        {publicRoutes.map(({ path, element: Element }) => (
          <Route
            key={path}
            path={path}
            element={
              isLoggedIn &&
              (path === "/" || path === "/sunstar-admin") ? (
                <Navigate to={`/dashboard/${authUser?.role}`} replace />
              ) : (
                <Element />
              )
            }
          />
        ))}

        <Route
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          {protectedRoutes.map(({ path, element: Element }) => (
            <Route key={path} path={path} element={<Element />} />
          ))}
        </Route>

        {errorRoutes.map(({ path, element: Element }) => (
          <Route key={path} path={path} element={<Element />} />
        ))}
      </Routes>
    </Router>
  );
};

export default AppRoutes;
