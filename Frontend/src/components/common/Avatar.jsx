export default function Avatar({
  src,
  name = "",
  size = "md",
  online = false,
}) {
  const sizes = {
    sm: "w-10 h-10 text-sm",

    md: "w-14 h-14 text-lg",

    lg: "w-20 h-20 text-2xl",

    xl: "w-28 h-28 text-4xl",
  };

  const initials = name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  return (
    <div className="relative inline-block">

      {src ? (
        <img
          src={src}
          alt={name}
          className={`rounded-full object-cover border-2 border-white shadow ${sizes[size]}`}
        />
      ) : (
        <div
          className={`
          bg-blue-600
          text-white
          rounded-full
          flex
          items-center
          justify-center
          font-bold
          ${sizes[size]}
          `}
        >
          {initials || "?"}
        </div>
      )}

      {online && (
        <span className="absolute bottom-1 right-1 w-4 h-4 rounded-full bg-green-500 border-2 border-white"></span>
      )}

    </div>
  );
}