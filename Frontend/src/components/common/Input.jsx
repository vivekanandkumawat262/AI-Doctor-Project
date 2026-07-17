import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa6";

export default function Input({
  label,
  type = "text",
  name,
  value,
  onChange,
  placeholder = "",
  error = "",
  success = "",
  helperText = "",
  required = false,
  disabled = false,
  icon = null,
  fullWidth = true,
}) {
  const [showPassword, setShowPassword] = useState(false);

  const inputType =
    type === "password"
      ? showPassword
        ? "text"
        : "password"
      : type;

  return (
    <div className={`${fullWidth ? "w-full" : ""} space-y-2`}>

      {label && (
        <label
          htmlFor={name}
          className="block font-semibold text-gray-700"
        >
          {label}

          {required && (
            <span className="text-red-500 ml-1">*</span>
          )}
        </label>
      )}

      <div className="relative">

        {icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
            {icon}
          </div>
        )}

        <input
          id={name}
          name={name}
          type={inputType}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          className={`
            w-full
            rounded-xl
            border
            px-4
            py-3
            transition
            outline-none

            ${icon ? "pl-11" : ""}

            ${
              error
                ? "border-red-500 focus:ring-2 focus:ring-red-200"
                : success
                ? "border-green-500 focus:ring-2 focus:ring-green-200"
                : "border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            }

            ${disabled ? "bg-gray-100 cursor-not-allowed" : ""}
          `}
        />

        {type === "password" && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </button>
        )}
      </div>

      {helperText && !error && !success && (
        <p className="text-sm text-gray-500">
          {helperText}
        </p>
      )}

      {error && (
        <p className="text-sm text-red-500">
          {error}
        </p>
      )}

      {success && (
        <p className="text-sm text-green-600">
          {success}
        </p>
      )}

    </div>
  );
}