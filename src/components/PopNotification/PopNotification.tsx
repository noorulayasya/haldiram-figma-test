//@ts-nocheck

import { useEffect } from "react";

function PopupNotification({ show, message, type, onClose }) {
  useEffect(() => {
    if (show) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [show]);

  useEffect(() => {
    if (show) {
      const timer = setTimeout(() => {
        onClose();
      }, 4000);

      return () => clearTimeout(timer);
    }
  }, [show, onClose]);

  if (!show) return null;

  const borderColor =
    type === "success"
      ? "border-green-500"
      : type === "error"
        ? "border-red-500"
        : "border-blue-500";

  const iconColor =
    type === "success"
      ? "text-green-500"
      : type === "error"
        ? "text-white"
        : "text-blue-500";

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/30 backdrop-blur-sm">
      {/* Modal */}
      <div className="relative flex h-[420px] w-[90%] max-w-[750px] flex-col items-center justify-center rounded-xl bg-[#af431d] p-12 text-center shadow-xl">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 cursor-pointer text-xl text-[#FFEBD3] hover:text-black"
        >
          ✕
        </button>

        {/* Tick Icon */}
        {type === "success" && (
          <div
            className={`mb-6 flex h-24 w-24 items-center justify-center rounded-full border-4 ${borderColor}`}
          >
            <span className={`text-4xl font-bold ${iconColor}`}>✓</span>
          </div>
        )}

        {type === "error" && (
          <div
            className={`mb-6 flex h-24 w-24 items-center justify-center rounded-full border-4 ${borderColor}`}
          >
            <span className={`text-4xl font-bold ${iconColor}`}>x</span>
          </div>
        )}

        {/* Message */}
        <h2 className="text-2xl font-semibold text-[#FFEBD3]">{message}</h2>
      </div>
    </div>
  );
}

export default PopupNotification;
