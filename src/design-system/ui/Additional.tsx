'use client';

import { useId, useState, type ReactNode } from 'react';

export interface ButtonGroupProps {
  items: Array<{ id: string; label: ReactNode; disabled?: boolean }>;
  value?: string;
  onChange?: (id: string) => void;
  orientation?: 'horizontal' | 'vertical';
}

export function ButtonGroup({
  items,
  value,
  onChange,
  orientation = 'horizontal',
}: ButtonGroupProps) {
  return (
    <div
      role={value ? 'radiogroup' : 'group'}
      aria-orientation={orientation}
      className="srod-button-group"
    >
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          role={value ? 'radio' : undefined}
          aria-checked={value ? item.id === value : undefined}
          aria-pressed={value ? undefined : item.id === value}
          disabled={item.disabled}
          onClick={() => onChange?.(item.id)}
          className="srod-button srod-button--outlined"
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}

export interface NumberInputProps {
  label: string;
  value: number | '';
  onChange: (value: number | '') => void;
  min?: number;
  max?: number;
  step?: number;
  precision?: number;
  error?: string;
}

export function NumberInput({
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
  precision,
  error,
}: NumberInputProps) {
  const id = useId();
  return (
    <label className="srod-field-label" htmlFor={id}>
      <span>{label}</span>
      <input
        id={id}
        className="srod-field"
        type="number"
        inputMode="decimal"
        value={value}
        min={min}
        max={max}
        step={step}
        aria-invalid={error ? true : undefined}
        onChange={(event) => {
          if (event.target.value === '') {
            onChange('');
            return;
          }
          const parsed = Number(event.target.value);
          if (Number.isFinite(parsed)) {
            onChange(precision === undefined ? parsed : Number(parsed.toFixed(precision)));
          }
        }}
      />
      {error ? <span className="srod-error">{error}</span> : null}
    </label>
  );
}

export interface ComboboxProps {
  label: string;
  options: Array<{ id: string; label: string }>;
  query: string;
  onQueryChange: (query: string) => void;
  onSelect: (id: string) => void;
  loading?: boolean;
  emptyText?: string;
}

export function Combobox({
  label,
  options,
  query,
  onQueryChange,
  onSelect,
  loading = false,
  emptyText = 'Nenhuma opção disponível.',
}: ComboboxProps) {
  const id = useId();
  const listId = `${id}-list`;
  const [open, setOpen] = useState(false);
  const visible = options.filter((option) =>
    option.label.toLocaleLowerCase('pt-BR').includes(query.toLocaleLowerCase('pt-BR')),
  );
  return (
    <div className="srod-combobox">
      <label className="srod-field-label" htmlFor={id}>
        <span>{label}</span>
        <input
          id={id}
          className="srod-field"
          value={query}
          role="combobox"
          aria-expanded={open}
          aria-controls={listId}
          aria-autocomplete="list"
          onFocus={() => setOpen(true)}
          onChange={(event) => {
            onQueryChange(event.target.value);
            setOpen(true);
          }}
          onKeyDown={(event) => {
            if (event.key === 'Escape') setOpen(false);
            if (event.key === 'Enter' && visible[0]) {
              event.preventDefault();
              onSelect(visible[0].id);
              setOpen(false);
            }
          }}
        />
      </label>
      {open ? (
        <ul id={listId} role="listbox" className="srod-combobox__list">
          {loading ? (
            <li role="option" aria-selected="false">
              Carregando...
            </li>
          ) : visible.length ? (
            visible.map((option) => (
              <li key={option.id} role="option" aria-selected="false">
                <button
                  type="button"
                  onClick={() => {
                    onSelect(option.id);
                    setOpen(false);
                  }}
                >
                  {option.label}
                </button>
              </li>
            ))
          ) : (
            <li role="status" aria-live="polite">
              {emptyText}
            </li>
          )}
        </ul>
      ) : null}
    </div>
  );
}

export interface RadioOption {
  id: string;
  label: ReactNode;
  disabled?: boolean;
}

export function RadioGroup({
  label,
  name,
  options,
  value,
  onChange,
}: {
  label: string;
  name: string;
  options: RadioOption[];
  value: string;
  onChange: (id: string) => void;
}) {
  return (
    <fieldset className="srod-radio-group">
      <legend>{label}</legend>
      {options.map((option) => (
        <label key={option.id}>
          <input
            type="radio"
            name={name}
            value={option.id}
            checked={value === option.id}
            disabled={option.disabled}
            onChange={() => onChange(option.id)}
          />
          <span>{option.label}</span>
        </label>
      ))}
    </fieldset>
  );
}

export function DatePicker({
  label,
  value,
  onChange,
  min,
  max,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  min?: string;
  max?: string;
}) {
  const id = useId();
  return (
    <label className="srod-field-label" htmlFor={id}>
      <span>{label}</span>
      <input
        id={id}
        className="srod-field"
        type="date"
        value={value}
        min={min}
        max={max}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}

export function TimePicker({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  const id = useId();
  return (
    <label className="srod-field-label" htmlFor={id}>
      <span>{label}</span>
      <input
        id={id}
        className="srod-field"
        type="time"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}

export function Avatar({
  name,
  image,
  size = 40,
}: {
  name: string;
  image?: string;
  size?: 32 | 40 | 48;
}) {
  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toLocaleUpperCase())
    .join('');
  return (
    <span
      className="srod-avatar"
      style={{ width: size, height: size }}
      aria-label={name}
      role="img"
    >
      {image ? (
        <span
          aria-hidden="true"
          style={{
            width: '100%',
            height: '100%',
            backgroundImage: `url("${image}")`,
            backgroundSize: 'cover',
          }}
        />
      ) : (
        <span aria-hidden="true">{initials}</span>
      )}
    </span>
  );
}

export function Divider({
  orientation = 'horizontal',
}: {
  orientation?: 'horizontal' | 'vertical';
}) {
  return (
    <hr className={`srod-divider srod-divider--${orientation}`} aria-orientation={orientation} />
  );
}

export function Loading({
  label = 'Carregando',
  size = 24,
}: {
  label?: string;
  size?: 20 | 24 | 32;
}) {
  return (
    <span className="srod-loading" role="status" aria-live="polite">
      <span
        className="srod-loading__indicator"
        style={{ width: size, height: size }}
        aria-hidden="true"
      />
      <span>{label}</span>
    </span>
  );
}

export function Tooltip({ content, children }: { content: ReactNode; children: ReactNode }) {
  const id = useId();
  return (
    <span className="srod-tooltip">
      <span aria-describedby={id}>{children}</span>
      <span id={id} role="tooltip" className="srod-tooltip__content">
        {content}
      </span>
    </span>
  );
}
