'use client';

import type { ButtonHTMLAttributes, ChangeEvent, ReactNode } from 'react';

export interface CheckboxProps {
  checked: boolean;
  indeterminate?: boolean;
  label: ReactNode;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
}

export function Checkbox({
  checked,
  indeterminate = false,
  label,
  onChange,
  disabled = false,
}: CheckboxProps) {
  return (
    <label className="srod-switch">
      <input
        type="checkbox"
        checked={checked}
        ref={(node) => {
          if (node) node.indeterminate = indeterminate;
        }}
        disabled={disabled}
        onChange={(event: ChangeEvent<HTMLInputElement>) => onChange(event.target.checked)}
      />
      <span aria-hidden="true" className="srod-switch__track">
        <span className="srod-switch__thumb" />
      </span>
      <span>{label}</span>
    </label>
  );
}

export interface SwitchProps {
  checked: boolean;
  label: ReactNode;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
}

export function Switch({ checked, label, onChange, disabled = false }: SwitchProps) {
  return (
    <label className="srod-switch">
      <input
        type="checkbox"
        role="switch"
        checked={checked}
        disabled={disabled}
        onChange={(event: ChangeEvent<HTMLInputElement>) => onChange(event.target.checked)}
      />
      <span aria-hidden="true" className="srod-switch__track">
        <span className="srod-switch__thumb" />
      </span>
      <span>{label}</span>
    </label>
  );
}

export interface BadgeProps {
  label: ReactNode;
  tone?: 'neutral' | 'success' | 'info' | 'warning' | 'error';
}

export function Badge({ label, tone = 'neutral' }: BadgeProps) {
  return (
    <span
      className={`srod-badge srod-badge--${tone}`}
      aria-label={typeof label === 'string' ? label : undefined}
    >
      {label}
    </span>
  );
}

export interface ChipProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onChange'> {
  label: ReactNode;
  selected?: boolean;
  removable?: boolean;
  onRemove?: () => void;
}

export function Chip({
  label,
  selected = false,
  removable = false,
  onRemove,
  className = '',
  type = 'button',
  ...props
}: ChipProps) {
  return (
    <span className={`srod-chip ${selected ? 'srod-chip--selected' : ''} ${className}`.trim()}>
      {props.onClick ? (
        <button
          type={type}
          className="srod-chip__action"
          aria-pressed={selected}
          onClick={props.onClick}
          disabled={props.disabled}
        >
          {label}
        </button>
      ) : (
        <span>{label}</span>
      )}
      {removable ? (
        <button
          type="button"
          className="srod-chip__remove"
          aria-label={`Remover ${typeof label === 'string' ? label : 'filtro'}`}
          onClick={() => {
            onRemove?.();
          }}
        >
          ×
        </button>
      ) : null}
    </span>
  );
}
