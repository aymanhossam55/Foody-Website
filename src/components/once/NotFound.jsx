import { Link } from "react-router";

const NotFound = () => {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
      <h1 className="text-6xl font-bold text-primary-1 mb-4">404</h1>
      <h2 className="text-2xl font-bold text-gray-800 mb-2">
        الصفحة غير موجودة
      </h2>
      <p className="text-gray-500 mb-6">
        الصفحة التي تبحث عنها غير متوفرة أو تم نقلها.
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

export default NotFound;
