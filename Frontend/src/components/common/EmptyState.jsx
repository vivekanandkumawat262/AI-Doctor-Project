import { FaBoxOpen } from "react-icons/fa6";
import Button from "./Button";

export default function EmptyState({
  icon = <FaBoxOpen />,
  title = "Nothing Found",
  description = "No data available.",
  buttonText,
  onClick,
}) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">

      <div className="text-7xl text-gray-300">

        {icon}

      </div>

      <h2 className="text-3xl font-bold mt-6">

        {title}

      </h2>

      <p className="text-gray-500 mt-3 max-w-md">

        {description}

      </p>

      {buttonText && (
        <div className="mt-8">

          <Button onClick={onClick}>
            {buttonText}
          </Button>

        </div>
      )}

    </div>
  );
}