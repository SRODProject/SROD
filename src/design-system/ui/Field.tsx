import type { InputHTMLAttributes, ReactNode, TextareaHTMLAttributes } from 'react';
import { useId } from 'react';

interface BaseFieldProps {
  label: string;
  helperText?: string;
  error?: string;
}

export interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'prefix'>, BaseFieldProps {
  suffix?: ReactNode;
  prefix?: ReactNode;
}

export function Input({
  label,
  helperText,
  error,
  suffix,
  prefix,
  id,
  className = '',
  ...props
}: InputProps) {
  const generatedId = useId();
  const fieldId = id || generatedId;
  const descriptionId = helperText || error ? `${fieldId}-description` : undefined;
  return (
    <label className="srod-field-label" htmlFor={fieldId}>
      <span>{label}</span>
      <span style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
        {prefix ? <span aria-hidden="true">{prefix}</span> : null}
        <input
          id={fieldId}
          className={`srod-field ${className}`.trim()}
          aria-invalid={error ? true : undefined}
          aria-describedby={descriptionId}
          {...props}
        />
        {suffix ? <span aria-hidden="true">{suffix}</span> : null}
      </span>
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

export interface TextareaProps
  extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'prefix'>, BaseFieldProps {}

export function Textarea({
  label,
  helperText,
  error,
  id,
  className = '',
  ...props
}: TextareaProps) {
  const generatedId = useId();
  const fieldId = id || generatedId;
  const descriptionId = helperText || error ? `${fieldId}-description` : undefined;
  return (
    <label className="srod-field-label" htmlFor={fieldId}>
      <span>{label}</span>
      <textarea
        id={fieldId}
        className={`srod-textarea ${className}`.trim()}
        aria-invalid={error ? true : undefined}
        aria-describedby={descriptionId}
        {...props}
      />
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
