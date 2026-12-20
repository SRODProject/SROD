import type { SelectHTMLAttributes } from 'react';
import { useId } from 'react';

export interface SelectOption {
  id: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'value'> {
  label: string;
  options: SelectOption[];
  value: string;
  placeholder?: string;
  error?: string;
  helperText?: string;
}

export function Select({
  label,
  options,
  value,
  placeholder,
  error,
  helperText,
  id,
  className = '',
  ...props
}: SelectProps) {
  const generatedId = useId();
  const fieldId = id || generatedId;
  const descriptionId = helperText || error ? `${fieldId}-description` : undefined;
  return (
    <label className="srod-field-label" htmlFor={fieldId}>
      <span>{label}</span>
      <select
        id={fieldId}
        className={`srod-select ${className}`.trim()}
        value={value}
        aria-invalid={error ? true : undefined}
        aria-describedby={descriptionId}
        {...props}
      >
        {placeholder ? (
          <option value="" disabled>
            {placeholder}
          </option>
        ) : null}
        {options.map((option) => (
          <option key={option.id} value={option.id} disabled={option.disabled}>
            {option.label}
          </option>
        ))}
      </select>
      {error ? (
        <span id={descriptionId} className="srod-error">
          {error}
        </span>
      ) : helperText ? (
        <span id={descriptionId} className="srod-helper">
          {helperText}
        </span>
      ) : null}
    </label>
  );
}
