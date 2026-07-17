import React from "react";

export default function Loader({
  size = "md",
  text = "Loading...",
  fullScreen = false,
}) {

  const sizes = {
    sm: "w-6 h-6",

    md: "w-10 h-10",

    lg: "w-16 h-16",
  };

  const content = (
    <div className="flex flex-col items-center justify-center gap-4">

      <div
        className={`
        border-4
        border-blue-600
        border-t-transparent
        rounded-full
        animate-spin
        ${sizes[size]}
        `}
      />

      <p className="text-gray-600">

        {text}

      </p>

    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 bg-white flex items-center justify-center z-50">

        {content}

      </div>
    );
  }

  return content;
}