import { useState } from "react";
import { FaShareAlt } from "react-icons/fa";
import apiClient from "../../../utils/ApiClient";
import { copyToClipboard } from "../../../utils/shareUtils";

const RecipeShare = ({ recipeId }) => {
  const [visible, setVisible] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [copied, setCopied] = useState(false);

  const currentUrl = `${window.location.origin}/recipe/${recipeId}`;

  const handleCopyAndShare = async () => {
    const ok = await copyToClipboard(currentUrl);
    if (!ok) return;
    setCopied(true);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
    setTimeout(() => setCopied(false), 2000);
    try {
      await apiClient.post(`/recipe/${recipeId}/share`);
    } catch (err) {
      // share count update is non-critical
      console.error("Share count failed:", err);
    }
  };

  return (
    <>
      <button
        type="button"
        aria-label="مشاركة الوصفة"
        className="w-10 h-10 flex items-center justify-center border border-primary-1 rounded-lg text-primary-1 hover:bg-primary-1 hover:text-white transition"
        onClick={() => setVisible(true)}
      >
        <FaShareAlt />
      </button>

      {showToast && (
        <div className="fixed top-4 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-4 py-2 rounded shadow-lg z-[100000]">
          تم نسخ رابط الوصفة بنجاح!
        </div>
      )}

      {visible && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40"
          onClick={() => setVisible(false)}
        >
          <div
            className="bg-white rounded-xl p-6 w-[90%] max-w-md shadow-lg text-right relative"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-bold text-lg mb-4 text-primary-1">
              مشاركة الوصفة
            </h3>
            <p className="text-sm text-gray-600 mb-2">رابط الوصفة:</p>
            <div className="flex items-center gap-2">
              <input
                readOnly
                value={currentUrl}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm"
                dir="ltr"
              />
              <button
                onClick={handleCopyAndShare}
                className="px-4 py-2 bg-primary-1 text-white rounded-md text-sm hover:bg-primary-1/90"
              >
                {copied ? "تم النسخ" : "نسخ"}
              </button>
            </div>

            <div className="text-left mt-4">
              <button
                onClick={() => setVisible(false)}
                className="text-sm text-gray-500 hover:underline"
              >
                إغلاق
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default RecipeShare;
