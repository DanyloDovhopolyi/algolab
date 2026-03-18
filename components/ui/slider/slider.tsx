import { forwardRef, type InputHTMLAttributes } from "react";
import { Input } from "../input";

export interface SliderProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string;
  min: number;
  max: number;
  step?: number;
  value: number;
  onValueChange?: (value: number) => void;
  showLabels?: boolean;
  showValue?: boolean;
  helperText?: string;
}

export const Slider = forwardRef<HTMLInputElement, SliderProps>(
  (
    {
      className = "",
      label,
      min,
      max,
      step = 1,
      value,
      onValueChange,
      showLabels = false,
      showValue = true,
      helperText,
      id,
      ...props
    },
    ref,
  ) => {
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const newValue = Number(e.target.value);
      onValueChange?.(newValue);
      props.onChange?.(e);
    };

    const displayLabel = showValue
      ? label
        ? `${label}: ${value}`
        : `${value}`
      : label;

    return (
      <div className="space-y-2">
        {displayLabel && (
          <label
            htmlFor={id}
            className="block text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            {displayLabel}
          </label>
        )}
        <Input
          ref={ref}
          id={id}
          type="range"
          variant="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={handleChange}
          className={className}
          {...props}
        />
        {showLabels && (
          <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
            <span>{min}</span>
            <span>{max}</span>
          </div>
        )}
        {helperText && (
          <p className="text-xs text-gray-500 dark:text-gray-400">
            {helperText}
          </p>
        )}
      </div>
    );
  },
);

Slider.displayName = "Slider";

