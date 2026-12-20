'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { IconButton } from './IconButton';

interface ModalProps {
  open: boolean;
  title: string;
  description?: string;
  onOpenChange: (open: boolean) => void;
  actions?: ReactNode;
  children: ReactNode;
}

export function Modal({ open, title, description, onOpenChange, actions, children }: ModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    panelRef.current?.focus();
  }, [open]);
  if (!open) return null;
  return (
    <div
      className="srod-modal-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onOpenChange(false);
      }}
    >
      <div
        ref={panelRef}
        className="srod-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="srod-modal-title"
        aria-describedby={description ? 'srod-modal-description' : undefined}
        tabIndex={-1}
        onKeyDown={(event) => {
          if (event.key === 'Escape') onOpenChange(false);
        }}
      >
        <header>
          <h2 id="srod-modal-title">{title}</h2>
          <IconButton icon="close" aria-label="Fechar" onClick={() => onOpenChange(false)} />
        </header>
        {description ? <p id="srod-modal-description">{description}</p> : null}
        {children}
        {actions ? <footer>{actions}</footer> : null}
      </div>
    </div>
  );
}

export function Drawer({
  open,
  title,
  onOpenChange,
  actions,
  children,
}: {
  open: boolean;
  title: string;
  onOpenChange: (open: boolean) => void;
  actions?: ReactNode;
  children: ReactNode;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (open) panelRef.current?.focus();
  }, [open]);
  if (!open) return null;
  return (
    <div
      className="srod-drawer-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onOpenChange(false);
      }}
    >
      <aside
        ref={panelRef}
        className="srod-drawer"
        role="dialog"
        aria-modal="true"
        aria-label={title}
        tabIndex={-1}
        onKeyDown={(event) => {
          if (event.key === 'Escape') onOpenChange(false);
        }}
      >
        <header>
          <h2>{title}</h2>
          <IconButton icon="close" aria-label="Fechar" onClick={() => onOpenChange(false)} />
        </header>
        {children}
        {actions ? <footer>{actions}</footer> : null}
      </aside>
    </div>
  );
}
