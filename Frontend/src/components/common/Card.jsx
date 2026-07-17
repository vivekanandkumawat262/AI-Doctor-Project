import React from "react";

export default function Card({
  title,
  subtitle,
  children,
  footer,
  className = "",
}) {
  return (
    <div
      className={`
      bg-white
      rounded-2xl
      shadow-md
      hover:shadow-xl
      transition-all
      duration-300
      overflow-hidden
      ${className}
      `}
    >
      {(title || subtitle) && (
        <div className="border-b px-6 py-4">

          {title && (
            <h2 className="text-xl font-bold">
              {title}
            </h2>
          )}

          {subtitle && (
            <p className="text-gray-500 mt-1">
              {subtitle}
            </p>
          )}

        </div>
      )}

      <div className="p-6">
        {children}
      </div>

      {footer && (
        <div className="border-t px-6 py-4 bg-gray-50">

          {footer}

        </div>
      )}
    </div>
  );
}