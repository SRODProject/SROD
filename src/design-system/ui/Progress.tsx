export interface ProgressProps {
  value?: number;
  max?: number;
  label: string;
  indeterminate?: boolean;
  unit?: string;
}

export function Progress({ value, max = 100, label, indeterminate = false, unit }: ProgressProps) {
  const determinate = !indeterminate && value !== undefined;
  const normalized = determinate ? Math.min(max, Math.max(0, value)) : 0;
  return (
    <div>
      <div>{label}</div>
      {determinate ? (
        <div
          className="srod-progress"
          role="progressbar"
          aria-label={label}
          aria-valuemin={0}
          aria-valuemax={max}
          aria-valuenow={normalized}
        >
          <div className="srod-progress__fill" style={{ width: `${(normalized / max) * 100}%` }} />
        </div>
      ) : (
        <div className="srod-progress" aria-label={label} aria-busy="true" />
      )}
      {determinate ? (
        <span>
          {normalized}
          {unit ? ` ${unit}` : ''}
        </span>
      ) : null}
    </div>
  );
}
