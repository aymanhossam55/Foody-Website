import Navbar from "./Navbar";
import Footer from "./Footer";
import { Navigate, Outlet, useLocation } from "react-router";

const getUser = () => {
  try {
    const raw = localStorage.getItem("user");
    return raw ? JSON.parse(raw) : null;
  } catch {
    localStorage.removeItem("user");
    return null;
  }
};

const Layout = () => {
  const location = useLocation();
  const user = getUser();
  const token = localStorage.getItem("token");

  return user && token ? (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1">
        <Outlet />
      </div>
      <Footer />
    </div>
  ) : (
    <Navigate to="/login" state={{ from: location }} replace />
  );
};

export default Layout;
