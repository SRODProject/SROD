// @vitest-environment jsdom

import { fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { describe, expect, it } from 'vitest';
import { Button } from '../../src/design-system/ui/Button';
import { Switch } from '../../src/design-system/ui/Selection';
import { Tabs } from '../../src/design-system/ui/Tabs';

describe('componentes fundamentais UI-12-04', () => {
  it('renderiza botão com estado de carregamento acessível', () => {
    render(
      <Button loading loadingText="Salvando">
        Salvar
      </Button>,
    );
    const button = screen.getByRole('button', { name: 'Salvando' });
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute('aria-busy', 'true');
  });

  it('switch comunica estado sem executar mutação de domínio', () => {
    let checked = false;
    render(
      <Switch
        checked={checked}
        label="Movimento reduzido"
        onChange={(value) => {
          checked = value;
        }}
      />,
    );
    const switchControl = screen.getByRole('switch', { name: 'Movimento reduzido' });
    fireEvent.click(switchControl);
    expect(checked).toBe(true);
  });

  it('tabs oferecem seleção por teclado com semântica e painel', () => {
    render(
      <Tabs
        tabs={[
          { id: 'um', label: 'Primeira', content: <p>Conteúdo primeiro</p> },
          { id: 'dois', label: 'Segunda', content: <p>Conteúdo segundo</p> },
        ]}
      />,
    );
    const first = screen.getByRole('tab', { name: 'Primeira' });
    first.focus();
    fireEvent.keyDown(first, { key: 'ArrowRight' });
    expect(screen.getByRole('tab', { name: 'Segunda' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Conteúdo segundo');
  });
});
