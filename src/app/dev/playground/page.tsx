'use client';

import { useState } from 'react';
import { Button } from '@/design-system/ui/Button';
import { IconButton } from '@/design-system/ui/IconButton';
import { Input } from '@/design-system/ui/Field';
import { Badge, Chip, Switch } from '@/design-system/ui/Selection';
import { Select } from '@/design-system/ui/Select';
import { Alert, EmptyState, Skeleton, Toast } from '@/design-system/ui/Feedback';
import { Progress } from '@/design-system/ui/Progress';
import { Modal, Drawer } from '@/design-system/ui/Overlays';
import { Tabs } from '@/design-system/ui/Tabs';
import { useSrodPreferences } from '@/design-system/preferences/provider';

export default function PlaygroundPage() {
  const { preferences, setTheme, setDensity, setTextScale, setMotion, restorePreferences } =
    useSrodPreferences();
  const [modalOpen, setModalOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selected, setSelected] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [toastVisible, setToastVisible] = useState(true);

  return (
    <main id="conteudo" className="srod-playground">
      <header>
        <p className="foundation-overline">Ambiente fictício — sem comandos operacionais</p>
        <h1>Playground do Design System</h1>
      </header>

      <section aria-labelledby="preferences-title">
        <h2 id="preferences-title">Preferências visuais</h2>
        <div className="srod-playground__grid">
          <Select
            label="Tema"
            value={preferences.theme}
            options={[
              { id: 'light', label: 'Claro' },
              { id: 'dark', label: 'Escuro' },
              { id: 'auto', label: 'Automático' },
            ]}
            onChange={(event) => setTheme(event.target.value as 'light' | 'dark' | 'auto')}
          />
          <Select
            label="Densidade"
            value={preferences.density}
            options={[
              { id: 'compact', label: 'Compacta' },
              { id: 'standard', label: 'Padrão' },
              { id: 'comfort', label: 'Confortável' },
            ]}
            onChange={(event) =>
              setDensity(event.target.value as 'compact' | 'standard' | 'comfort')
            }
          />
          <Select
            label="Texto"
            value={String(preferences.textScale)}
            options={[
              { id: '100', label: '100%' },
              { id: '110', label: '110%' },
              { id: '120', label: '120%' },
              { id: '130', label: '130%' },
              { id: '140', label: '140%' },
              { id: '150', label: '150%' },
            ]}
            onChange={(event) => setTextScale(Number(event.target.value))}
          />
          <Select
            label="Movimento"
            value={preferences.motion}
            options={[
              { id: 'standard', label: 'Padrão' },
              { id: 'reduced', label: 'Reduzido' },
              { id: 'off', label: 'Desativado' },
            ]}
            onChange={(event) => setMotion(event.target.value as 'standard' | 'reduced' | 'off')}
          />
        </div>
        <Button variant="outlined" onClick={restorePreferences}>
          Restaurar preferências
        </Button>
      </section>

      <section aria-labelledby="components-title">
        <h2 id="components-title">Componentes fundamentais</h2>
        <div className="srod-playground__grid">
          <Button onClick={() => setToastVisible(true)}>Ação principal</Button>
          <Button variant="outlined">Contorno</Button>
          <Button variant="danger">Ação perigosa simulada</Button>
          <IconButton icon="close" aria-label="Fechar demonstração" />
          <Badge label="Informação" tone="info" />
          <Chip
            label="Filtro fictício"
            selected={selected}
            onClick={() => setSelected((value) => !value)}
          />
        </div>
        <div className="srod-playground__grid">
          <Input
            label="Campo de exemplo"
            value={inputValue}
            onChange={(event) => setInputValue(event.target.value)}
            helperText="Conteúdo fictício; nenhum dado é enviado."
          />
          <Switch checked={selected} onChange={setSelected} label="Preferência simulada" />
        </div>
      </section>

      <section aria-labelledby="states-title">
        <h2 id="states-title">Estados e sobreposições</h2>
        <div className="srod-playground__grid">
          <Alert tone="info" title="Estado informativo" description="Texto persistente." />
          <Progress label="Processamento fictício" indeterminate />
          <Skeleton count={2} />
          <EmptyState
            title="Nenhum resultado"
            description="Este estado não representa dados reais."
          />
        </div>
        <div className="srod-playground__grid">
          <Button onClick={() => setModalOpen(true)}>Abrir modal</Button>
          <Button variant="outlined" onClick={() => setDrawerOpen(true)}>
            Abrir drawer
          </Button>
        </div>
      </section>

      <section aria-labelledby="tabs-title">
        <h2 id="tabs-title">Abas</h2>
        <Tabs
          tabs={[
            {
              id: 'ficticio',
              label: 'Fictício',
              content: <p>Conteúdo exclusivamente demonstrativo.</p>,
            },
            { id: 'estado', label: 'Estado', content: <Badge label="Normal" tone="success" /> },
          ]}
        />
      </section>

      {toastVisible ? (
        <Toast
          tone="info"
          message="Feedback de demonstração."
          action={
            <Button variant="text" onClick={() => setToastVisible(false)}>
              Dispensar
            </Button>
          }
        />
      ) : null}

      <Modal open={modalOpen} title="Modal fictício" onOpenChange={setModalOpen}>
        <p>Nenhuma ação operacional será executada.</p>
      </Modal>
      <Drawer open={drawerOpen} title="Drawer fictício" onOpenChange={setDrawerOpen}>
        <p>Conteúdo de demonstração sem persistência.</p>
      </Drawer>
    </main>
  );
}
