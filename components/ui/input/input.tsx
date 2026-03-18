import { forwardRef, type InputHTMLAttributes } from "react";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  variant?: "default" | "range";
  label?: string;
  error?: string;
  helperText?: string;
}

const inputVariants = {
  default:
    "w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent",
  range:
    "w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer focus:outline-none",
};

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className = "",
      variant = "default",
      label,
      error,
      helperText,
      id,
      ...props
    },
    ref
  ) => {
    const inputClasses = `${inputVariants[variant]} ${
      error ? "border-red-500" : ""
    } ${className}`;

    const inputElement = (
      <input
        ref={ref}
        id={id}
        className={inputClasses}
        aria-invalid={error ? "true" : "false"}
        aria-describedby={
          error || helperText
            ? `${id}-${error ? "error" : "helper"}`
            : undefined
        }
        {...props}
      />
    );

    if (!label && !error && !helperText) {
      return inputElement;
    }

    return (
      <div className="space-y-1">
        {label && (
          <label
            htmlFor={id}
            className="block text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            {label}
          </label>
        )}
        {inputElement}
        {error && (
          <p
            id={`${id}-error`}
            className="text-sm text-red-600 dark:text-red-400"
            role="alert"
          >
            {error}
          </p>
        )}
        {helperText && !error && (
          <p
            id={`${id}-helper`}
            className="text-sm text-gray-500 dark:text-gray-400"
          >
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
