import { useState, useEffect, useRef } from "react";
import rocket from "/assets/alert/rocket.webp";
import Button from "../Buttons/Button";

const Alert = ({
  message,
  subMessage,
  isOpen,
  onClose,
  autoClose = false,
  autoCloseTime = 5000,
  type = "success",
}) => {
  const [isVisible, setIsVisible] = useState(isOpen);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    setIsVisible(isOpen);

    if (isOpen && autoClose) {
      const timer = setTimeout(() => {
        setIsVisible(false);
        if (onCloseRef.current) onCloseRef.current();
      }, autoCloseTime);

      return () => clearTimeout(timer);
    }
  }, [isOpen, autoClose, autoCloseTime]);

  // Close on Escape
  useEffect(() => {
    if (!isVisible) return;
    const handleKey = (e) => {
      if (e.key === "Escape") {
        setIsVisible(false);
        if (onCloseRef.current) onCloseRef.current();
      }
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [isVisible]);

  const handleClose = () => {
    setIsVisible(false);
    if (onCloseRef.current) onCloseRef.current();
  };

  if (!isVisible) return null;

  const isSuccess = type === "success";

  return (
    <div
      className="fixed inset-0 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="flex flex-col items-center text-center bg-white rounded-lg shadow-lg p-8 max-w-lg w-full animate-fade-in">
        <img
          src={rocket}
          alt="Rocket"
          className="w-44 h-44 mb-6 animate-bounce-slow"
        />

        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          {message || "تم تسجيل حسابك"}{" "}
          {isSuccess ? (
            <span className="text-green-600">بنجاح</span>
          ) : (
            <span className="text-primary-1">فشل</span>
          )}
        </h2>

        <p className="text-gray-600 mb-8">{subMessage}</p>

        <Button
          label={isSuccess ? "التالي" : "حسناً"}
          onClick={handleClose}
          className="bg-primary-1 hover:bg-hover_primary-1 text-white font-semibold py-3 px-8 rounded-lg w-full max-w-xs"
        />
      </div>
    </div>
  );
};

export default Alert;
