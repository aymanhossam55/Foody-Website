import { Link, Outlet } from "react-router";

// Guards business-only pages (dashboard, add/edit entities).
// The backend must still enforce authorization; this is only UX protection.
const BusinessRoute = () => {
  let user = null;
  try {
    user = JSON.parse(localStorage.getItem("user") || "null");
  } catch {
    user = null;
  }

  if (user && user.role === "BUSINESS") {
    return <Outlet />;
  }

  return (
    <div className="min-h-[50vh] flex flex-col items-center justify-center text-center px-4">
      <h2 className="text-2xl font-bold text-gray-800 mb-2">
        هذا القسم مخصص لحسابات الأعمال
      </h2>
      <p className="text-gray-500 mb-6">
        يرجى تسجيل الدخول بحساب أعمال للوصول إلى لوحة التحكم وإدارة المحتوى.
      </p>
      <Link
        to="/"
        className="px-6 py-2 bg-primary-1 text-white rounded-md hover:bg-hover_primary-1"
      >
        العودة للرئيسية
      </Link>
    </div>
  );
};

export default BusinessRoute;
