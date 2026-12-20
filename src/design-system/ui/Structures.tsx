'use client';

import type { FormEvent, ReactNode } from 'react';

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

export interface TableColumn {
  id: string;
  label: string;
  essential?: boolean;
  sortable?: boolean;
  width?: string;
}

export function Table({
  columns,
  rows,
  rowId,
  caption,
  loading = false,
}: {
  columns: TableColumn[];
  rows: Array<Record<string, ReactNode>>;
  rowId: (row: Record<string, ReactNode>) => string;
  caption: string;
  loading?: boolean;
}) {
  return (
    <div className="srod-table-wrap" aria-busy={loading || undefined}>
      <table className="srod-table">
        <caption>{caption}</caption>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.id} scope="col" style={{ width: column.width }}>
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={rowId(row)}>
              {columns.map((column) => (
                <td key={column.id}>{row[column.id]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {loading ? <div role="status">Carregando...</div> : null}
    </div>
  );
}

export function FilterBar({ children, onClear }: { children: ReactNode; onClear?: () => void }) {
  return (
    <div className="srod-filter-bar" role="search">
      <div>{children}</div>
      {onClear ? (
        <button type="button" className="srod-button srod-button--text" onClick={onClear}>
          Limpar filtros
        </button>
      ) : null}
    </div>
  );
}

export function Search({
  value,
  onChange,
  onSubmit,
  label = 'Pesquisar',
}: {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  label?: string;
}) {
  return (
    <form
      role="search"
      className="srod-search"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
    >
      <label htmlFor="srod-search-input">{label}</label>
      <input
        id="srod-search-input"
        className="srod-field"
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      <button type="submit" className="srod-button srod-button--filled">
        Pesquisar
      </button>
    </form>
  );
}

export function List({
  items,
  itemId,
  children,
}: {
  items: Array<Record<string, ReactNode>>;
  itemId: (item: Record<string, ReactNode>) => string;
  children: (item: Record<string, ReactNode>) => ReactNode;
}) {
  return (
    <ul className="srod-list">
      {items.map((item) => (
        <li key={itemId(item)}>{children(item)}</li>
      ))}
    </ul>
  );
}

export function Menu({
  label,
  items,
}: {
  label: string;
  items: Array<{ id: string; label: ReactNode; disabled?: boolean; onAction?: () => void }>;
}) {
  return (
    <details className="srod-menu">
      <summary>{label}</summary>
      <div role="menu">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            role="menuitem"
            disabled={item.disabled}
            onClick={item.onAction}
          >
            {item.label}
          </button>
        ))}
      </div>
    </details>
  );
}

export function Accordion({
  sections,
  expandedIds,
  onChange,
}: {
  sections: Array<{ id: string; title: ReactNode; content: ReactNode }>;
  expandedIds: string[];
  onChange: (ids: string[]) => void;
}) {
  return (
    <div className="srod-accordion">
      {sections.map((section) => {
        const expanded = expandedIds.includes(section.id);
        return (
          <section key={section.id}>
            <h3>
              <button
                type="button"
                aria-expanded={expanded}
                aria-controls={`accordion-${section.id}`}
                onClick={() =>
                  onChange(
                    expanded
                      ? expandedIds.filter((id) => id !== section.id)
                      : [...expandedIds, section.id],
                  )
                }
              >
                {section.title}
              </button>
            </h3>
            <div id={`accordion-${section.id}`} hidden={!expanded}>
              {section.content}
            </div>
          </section>
        );
      })}
    </div>
  );
}

export function Breadcrumbs({
  items,
  current,
}: {
  items: Array<{ label: ReactNode; href: string }>;
  current: ReactNode;
}) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="srod-breadcrumbs">
        {items.map((item) => (
          <li key={item.href}>
            <a href={item.href}>{item.label}</a>
          </li>
        ))}
        <li aria-current="page">{current}</li>
      </ol>
    </nav>
  );
}

export function Popover({ trigger, content }: { trigger: ReactNode; content: ReactNode }) {
  return (
    <details className="srod-popover">
      <summary>{trigger}</summary>
      <div role="dialog" aria-label="Informações">
        {content}
      </div>
    </details>
  );
}

export function Notification({
  category,
  title,
  timestamp,
  read,
}: {
  category: 'informativa' | 'atencao' | 'critica';
  title: ReactNode;
  timestamp: ReactNode;
  read: boolean;
}) {
  return (
    <article
      className="srod-notification"
      data-category={category}
      aria-current={read ? undefined : 'true'}
    >
      <strong>{title}</strong>
      <small>{timestamp}</small>
      <span>{read ? 'Lida' : 'Não lida'}</span>
    </article>
  );
}

export function Form({
  title,
  children,
  onSubmit,
  submitting = false,
}: {
  title: string;
  children: ReactNode;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  submitting?: boolean;
}) {
  return (
    <form
      className="srod-form"
      aria-busy={submitting || undefined}
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit(event);
      }}
    >
      <h2>{title}</h2>
      {children}
    </form>
  );
}

export function ChartContainer({
  title,
  summary,
  tableData,
  children,
}: {
  title: string;
  summary: string;
  tableData: ReactNode;
  children: ReactNode;
}) {
  return (
    <figure className="srod-chart">
      <figcaption>
        <strong>{title}</strong>
        <span>{summary}</span>
      </figcaption>
      <div aria-hidden="true">{children}</div>
      <details>
        <summary>Alternativa tabular</summary>
        {tableData}
      </details>
    </figure>
  );
}
