import { useEffect } from "react";
import { FaXmark } from "react-icons/fa6";

export default function Modal({
  isOpen,
  onClose,
  title,
  children,
  footer,
  size = "md",
  closeOnOverlay = true,
}) {
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") onClose();
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEsc);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "auto";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const sizes = {
    sm: "max-w-md",
    md: "max-w-2xl",
    lg: "max-w-4xl",
    xl: "max-w-6xl",
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 flex justify-center items-center p-4"
      onClick={closeOnOverlay ? onClose : undefined}
    >
      <div
        className={`bg-white rounded-2xl shadow-2xl w-full ${sizes[size]} animate-fadeIn`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}

        <div className="flex justify-between items-center border-b px-6 py-5">

          <h2 className="text-2xl font-bold">

            {title}

          </h2>

          <button
            onClick={onClose}
            className="text-2xl hover:text-red-500 transition"
          >
            <FaXmark />
          </button>

        </div>

        {/* Body */}

        <div className="p-6">

          {children}

        </div>

        {/* Footer */}

        {footer && (
          <div className="border-t px-6 py-5 bg-gray-50">

            {footer}

          </div>
        )}
      </div>
    </div>
  );
}