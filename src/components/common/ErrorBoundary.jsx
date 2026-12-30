import { Component } from "react";
import { Link } from "react-router";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error("Unhandled UI error:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-6 text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">
            حدث خطأ غير متوقع
          </h1>
          <p className="text-gray-500 mb-6">
            نعتذر عن هذا الخطأ، يرجى إعادة تحميل الصفحة أو العودة للرئيسية.
          </p>
          <div className="flex gap-3">
            <button
              onClick={() => window.location.reload()}
              className="px-5 py-2 bg-primary-1 text-white rounded-md hover:bg-hover_primary-1"
            >
              إعادة التحميل
            </button>
            <Link
              to="/"
              onClick={() => this.setState({ hasError: false })}
              className="px-5 py-2 border border-primary-1 text-primary-1 rounded-md hover:bg-primary-1 hover:text-white"
            >
              الرئيسية
            </Link>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
