import type { ButtonHTMLAttributes, ReactNode } from 'react';

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: ReactNode;
  'aria-label': string;
  pressed?: boolean;
}

export function IconButton({
  icon,
  pressed,
  className = '',
  type = 'button',
  ...props
}: IconButtonProps) {
  return (
    <button
      type={type}
      className={`srod-icon-button ${className}`.trim()}
      aria-pressed={pressed === undefined ? undefined : pressed}
      {...props}
    >
      <span aria-hidden="true">{icon}</span>
    </button>
  );
}
