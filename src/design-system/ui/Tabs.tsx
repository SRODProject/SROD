'use client';

import { useState, type ReactNode } from 'react';

export interface TabItem {
  id: string;
  label: string;
  content: ReactNode;
}

export function Tabs({
  tabs,
  activeId,
  onChange,
}: {
  tabs: TabItem[];
  activeId?: string;
  onChange?: (id: string) => void;
}) {
  const [internalId, setInternalId] = useState(tabs[0]?.id);
  const selectedId = activeId ?? internalId;
  const selectedIndex = Math.max(
    0,
    tabs.findIndex((tab) => tab.id === selectedId),
  );

  const select = (id: string) => {
    setInternalId(id);
    onChange?.(id);
  };

  return (
    <div className="srod-tabs">
      <div className="srod-tablist" role="tablist" aria-label="Abas">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            id={`tab-${tab.id}`}
            className="srod-tab"
            role="tab"
            aria-selected={tab.id === selectedId}
            aria-controls={`panel-${tab.id}`}
            tabIndex={tab.id === selectedId ? 0 : -1}
            onClick={() => select(tab.id)}
            onKeyDown={(event) => {
              if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return;
              event.preventDefault();
              let next = selectedIndex;
              if (event.key === 'ArrowRight') next = (selectedIndex + 1) % tabs.length;
              if (event.key === 'ArrowLeft') next = (selectedIndex - 1 + tabs.length) % tabs.length;
              if (event.key === 'Home') next = 0;
              if (event.key === 'End') next = tabs.length - 1;
              select(tabs[next].id);
              document.getElementById(`tab-${tabs[next].id}`)?.focus();
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {tabs.map((tab) =>
        tab.id === selectedId ? (
          <div
            key={tab.id}
            id={`panel-${tab.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${tab.id}`}
            tabIndex={0}
          >
            {tab.content}
          </div>
        ) : null,
      )}
    </div>
  );
}
