'use client';

import { useState } from 'react';
import { notFound } from 'next/navigation';
import { Button } from '@/design-system/ui/Button';
import { IconButton } from '@/design-system/ui/IconButton';
import { Input, Textarea } from '@/design-system/ui/Field';
import { Badge, Checkbox, Chip, Switch } from '@/design-system/ui/Selection';
import { Select } from '@/design-system/ui/Select';
import { Alert, EmptyState, ErrorState, Skeleton, Toast } from '@/design-system/ui/Feedback';
import { Progress } from '@/design-system/ui/Progress';
import { Modal, Drawer } from '@/design-system/ui/Overlays';
import { Tabs } from '@/design-system/ui/Tabs';
import {
  Avatar,
  ButtonGroup,
  Combobox,
  DatePicker,
  Divider,
  Loading,
  NumberInput,
  RadioGroup,
  TimePicker,
  Tooltip,
} from '@/design-system/ui/Additional';
import {
  Container,
  Accordion,
  Breadcrumbs,
  BulkSelection,
  Card,
  ChartContainer,
  FilterBar,
  Form,
  List,
  Menu,
  MetricCard,
  Notification,
  Pagination,
  Popover,
  Search,
  Table,
  Toolbar,
} from '@/design-system/ui/Structures';
import { useSrodPreferences } from '@/design-system/preferences/provider';

export const dynamic = 'force-dynamic';

export default function PlaygroundPage() {
  if (process.env.NODE_ENV === 'production') {
    notFound();
  }
  const { preferences, setTheme, setDensity, setTextScale, setMotion, restorePreferences } =
    useSrodPreferences();
  const [modalOpen, setModalOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selected, setSelected] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [toastVisible, setToastVisible] = useState(true);
  const [numberValue, setNumberValue] = useState<number | ''>(20);
  const [radioValue, setRadioValue] = useState('um');
  const [dateValue, setDateValue] = useState('2026-12-20');
  const [timeValue, setTimeValue] = useState('14:30');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [expandedIds, setExpandedIds] = useState<string[]>(['dados']);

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
          <Textarea
            label="Área de texto fictícia"
            value=""
            onChange={() => undefined}
            helperText="Conteúdo fictício."
          />
          <Checkbox checked={selected} onChange={setSelected} label="Checkbox fictício" />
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
          <ErrorState kind="unknown" message="Estado de erro fictício e seguro." />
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

      <section aria-labelledby="components-remaining-title">
        <h2 id="components-remaining-title">Componentes B03–B21 e C01–C24</h2>
        <h3>Inventário dos 45 componentes fundamentais</h3>
        <ul aria-label="Inventário de componentes fundamentais">
          {[
            'B01 Button',
            'B02 IconButton',
            'B03 ButtonGroup',
            'B04 Input',
            'B05 NumberInput',
            'B06 Textarea',
            'B07 Select',
            'B08 Combobox',
            'B09 Checkbox',
            'B10 Radio/RadioGroup',
            'B11 Switch',
            'B12 DatePicker',
            'B13 Time/DateTime',
            'B14 Badge',
            'B15 Chip/Tag',
            'B16 Tooltip',
            'B17 Avatar',
            'B18 Divider',
            'B19 Progress',
            'B20 Skeleton',
            'B21 Loading',
            'C01 Table',
            'C02 Pagination',
            'C03 FilterBar',
            'C04 Search',
            'C05 Card',
            'C06 List',
            'C07 Tabs',
            'C08 Menu/Dropdown',
            'C09 Accordion',
            'C10 Breadcrumbs',
            'C11 Modal/Dialog',
            'C12 Drawer',
            'C13 Popover',
            'C14 Alert',
            'C15 Toast',
            'C16 Notification',
            'C17 Form',
            'C18 Toolbar',
            'C19 BulkSelection',
            'C20 EmptyState',
            'C21 ErrorState',
            'C22 MetricCard',
            'C23 ChartContainer',
            'C24 Container/Section',
          ].map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <h3>B03–B13 Controles adicionais</h3>
        <div className="srod-playground__grid">
          <ButtonGroup
            value="um"
            items={[
              { id: 'um', label: 'Opção 1' },
              { id: 'dois', label: 'Opção 2' },
            ]}
            onChange={() => undefined}
          />
          <NumberInput
            label="Número"
            value={numberValue}
            onChange={setNumberValue}
            min={0}
            max={100}
          />
          <Combobox
            label="Combobox"
            query={query}
            onQueryChange={setQuery}
            onSelect={() => undefined}
            options={[
              { id: 'a', label: 'Opção fictícia A' },
              { id: 'b', label: 'Opção fictícia B' },
            ]}
          />
          <RadioGroup
            label="Grupo exclusivo"
            name="playground-radio"
            value={radioValue}
            onChange={setRadioValue}
            options={[
              { id: 'um', label: 'Primeiro' },
              { id: 'dois', label: 'Segundo' },
            ]}
          />
          <DatePicker label="Data" value={dateValue} onChange={setDateValue} />
          <TimePicker label="Hora" value={timeValue} onChange={setTimeValue} />
        </div>

        <h3>B14–B21 Informação e feedback</h3>
        <div className="srod-playground__grid">
          <Tooltip content="Ajuda acessível fictícia">
            <Button variant="text">Tooltip</Button>
          </Tooltip>
          <Avatar name="Pessoa Fictícia" size={48} />
          <Divider />
          <Loading label="Carregando fictício" size={24} />
        </div>

        <h3>C01–C24 Estruturas compostas</h3>
        <Container title="Seção C24 Container">
          <p>Região semântica de demonstração sem regra de domínio.</p>
        </Container>
        <div className="srod-playground__grid">
          <Card
            title="Cartão fictício"
            description="Sem dados institucionais"
            actions={<Button variant="text">Detalhar</Button>}
          >
            <p>Conteúdo demonstrativo.</p>
          </Card>
          <MetricCard label="Indicador fictício" value={null} period="Sem recorte real" />
          <BulkSelection selectedCount={2} eligibleCount={5} scope="Página fictícia" />
          <Notification
            category="informativa"
            title="Notificação fictícia"
            timestamp="20/12/2026"
            read={false}
          />
        </div>

        <FilterBar onClear={() => undefined}>
          <Input
            label="Filtro fictício"
            value=""
            onChange={() => undefined}
            placeholder="Critério"
          />
        </FilterBar>
        <Search value={query} onChange={setQuery} onSubmit={() => undefined} />
        <Toolbar
          secondaryActions={<Button variant="text">Secundária</Button>}
          primaryAction={<Button>Principal</Button>}
        />
        <Pagination page={page} pageSize={20} total={45} onChange={setPage} />
        <Table
          caption="Tabela fictícia"
          rowId={(row) => String(row.id)}
          columns={[
            { id: 'id', label: 'ID', essential: true },
            { id: 'nome', label: 'Nome', essential: true },
          ]}
          rows={[
            { id: 'F001', nome: 'Registro fictício 1' },
            { id: 'F002', nome: 'Registro fictício 2' },
          ]}
        />
        <List
          items={[
            { id: '1', nome: 'Item fictício 1' },
            { id: '2', nome: 'Item fictício 2' },
          ]}
          itemId={(item) => String(item.id)}
        >
          {(item) => <span>{item.nome}</span>}
        </List>
        <Menu
          label="Menu fictício"
          items={[
            { id: 'a', label: 'Ação demonstrativa', onAction: () => undefined },
            { id: 'b', label: 'Ação desativada', disabled: true },
          ]}
        />
        <Accordion
          sections={[
            { id: 'dados', title: 'Dados fictícios', content: <p>Conteúdo demonstrativo.</p> },
            { id: 'estado', title: 'Estado fictício', content: <Badge label="Normal" /> },
          ]}
          expandedIds={expandedIds}
          onChange={setExpandedIds}
        />
        <Breadcrumbs items={[{ label: 'Início fictício', href: '#' }]} current="Playground" />
        <Popover
          trigger={<Button variant="text">Popover</Button>}
          content={<p>Conteúdo fictício.</p>}
        />
        <Form title="Formulário fictício" onSubmit={() => undefined}>
          <Input label="Campo fictício" value="" onChange={() => undefined} />
          <Button type="submit">Enviar demonstração</Button>
        </Form>
        <ChartContainer
          title="Gráfico fictício"
          summary="Sem dados reais."
          tableData={
            <Table
              caption="Dados tabulares fictícios"
              rowId={(row) => String(row.item)}
              columns={[{ id: 'item', label: 'Item' }]}
              rows={[{ item: 'Exemplo' }]}
            />
          }
        >
          <div className="srod-playground__chart" aria-label="Gráfico vazio fictício" />
        </ChartContainer>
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
