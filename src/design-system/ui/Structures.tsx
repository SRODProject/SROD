'use client';

import type { ReactNode } from 'react';

export function Pagination({
  page,
  pageSize,
  total,
  onChange,
}: {
  page: number;
  pageSize: number | 'all';
  total: number;
  onChange: (page: number) => void;
}) {
  const size = pageSize === 'all' ? total : pageSize;
  const pages = size > 0 ? Math.max(1, Math.ceil(total / size)) : 1;
  return (
    <nav aria-label="Paginação" className="srod-pagination">
      <button type="button" disabled={page <= 1} onClick={() => onChange(page - 1)}>
        Anterior
      </button>
      <span aria-live="polite">
        Página {page} de {pages}
      </span>
      <button type="button" disabled={page >= pages} onClick={() => onChange(page + 1)}>
        Próxima
      </button>
    </nav>
  );
}

export function Card({
  title,
  description,
  children,
  actions,
}: {
  title: string;
  description?: string;
  children?: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <article className="srod-card">
      <header>
        <h2>{title}</h2>
        {description ? <p>{description}</p> : null}
      </header>
      {children}
      {actions ? <footer>{actions}</footer> : null}
    </article>
  );
}

export function Toolbar({
  primaryAction,
  secondaryActions,
}: {
  primaryAction?: ReactNode;
  secondaryActions?: ReactNode;
}) {
  return (
    <div className="srod-toolbar" role="toolbar" aria-label="Ações da visualização">
      <div>{secondaryActions}</div>
      <div>{primaryAction}</div>
    </div>
  );
}

export function MetricCard({
  label,
  value,
  unit,
  period,
}: {
  label: string;
  value: number | null;
  unit?: string;
  period?: string;
}) {
  return (
    <article className="srod-metric-card" aria-label={label}>
      <span>{label}</span>
      <strong>
        {value === null ? 'Não disponível' : value}
        {value !== null && unit ? ` ${unit}` : ''}
      </strong>
      {period ? <small>{period}</small> : null}
    </article>
  );
}

export function Container({
  title,
  children,
  actions,
}: {
  title?: string;
  children: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <section className="srod-container">
      {title ? (
        <header>
          <h2>{title}</h2>
          {actions}
        </header>
      ) : null}
      {children}
    </section>
  );
}

export function BulkSelection({
  selectedCount,
  eligibleCount,
  scope,
}: {
  selectedCount: number;
  eligibleCount: number;
  scope: string;
}) {
  return (
    <div className="srod-bulk-selection" role="status">
      {selectedCount} selecionados de {eligibleCount} elegíveis — {scope}
    </div>
  );
}
