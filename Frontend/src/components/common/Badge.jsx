export default function Badge({
  children,
  variant = "primary",
  rounded = true,
}) {
  const variants = {
    primary: "bg-blue-100 text-blue-700",

    success: "bg-green-100 text-green-700",

    danger: "bg-red-100 text-red-700",

    warning: "bg-yellow-100 text-yellow-700",

    gray: "bg-gray-200 text-gray-700",

    purple: "bg-purple-100 text-purple-700",

    cyan: "bg-cyan-100 text-cyan-700",
  };

  return (
    <span
      className={`
      inline-flex
      items-center
      px-3
      py-1
      text-sm
      font-semibold
      ${rounded ? "rounded-full" : "rounded-lg"}
      ${variants[variant]}
      `}
    >
      {children}
    </span>
  );
}