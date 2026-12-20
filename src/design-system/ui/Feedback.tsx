import type { ReactNode } from 'react';

export interface AlertProps {
  tone?: 'neutral' | 'success' | 'info' | 'warning' | 'error';
  title?: string;
  description: ReactNode;
  actions?: ReactNode;
}

export function Alert({ tone = 'neutral', title, description, actions }: AlertProps) {
  return (
    <div className={`srod-alert srod-alert--${tone}`} role={tone === 'error' ? 'alert' : 'status'}>
      <div>
        {title ? <strong>{title}</strong> : null}
        <div>{description}</div>
      </div>
      {actions ? <div>{actions}</div> : null}
    </div>
  );
}

export interface ToastProps {
  tone?: 'neutral' | 'success' | 'info' | 'warning' | 'error';
  message: ReactNode;
  action?: ReactNode;
}

export function Toast({ tone = 'info', message, action }: ToastProps) {
  return (
    <div className={`srod-toast srod-toast--${tone}`} role={tone === 'error' ? 'alert' : 'status'}>
      <div>{message}</div>
      {action ? <div>{action}</div> : null}
    </div>
  );
}

export function EmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <section className="srod-empty" aria-labelledby="srod-empty-title">
      <div>
        <h2 id="srod-empty-title">{title}</h2>
        <p>{description}</p>
        {action}
      </div>
    </section>
  );
}

export function ErrorState({
  kind,
  message,
  retry,
}: {
  kind: 'error' | 'denied' | 'offline' | 'conflict' | 'unknown';
  message: string;
  retry?: ReactNode;
}) {
  return (
    <section className="srod-error-state" role="alert" aria-label={`Estado ${kind}`}>
      <div>
        <h2>Não foi possível concluir</h2>
        <p>{message}</p>
        {retry}
      </div>
    </section>
  );
}

export function Skeleton({ count = 1 }: { count?: number }) {
  return (
    <div aria-hidden="true">
      {Array.from({ length: count }, (_, index) => (
        <div key={index} className="srod-skeleton" />
      ))}
    </div>
  );
}
