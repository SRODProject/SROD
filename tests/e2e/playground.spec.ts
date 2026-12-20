import { expect, test } from '@playwright/test';

test('Playground aplica preferências e estados sem executar comandos', async ({ page }) => {
  await page.goto('/dev/playground');
  await expect(page.getByRole('heading', { name: 'Playground do Design System' })).toBeVisible();

  await page.getByLabel('Tema').selectOption('dark');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

  await page.getByLabel('Densidade').selectOption('comfort');
  await expect(page.locator('html')).toHaveAttribute('data-density', 'comfort');

  await page.getByLabel('Texto').selectOption('150');
  await expect(page.locator('html')).toHaveAttribute('style', /150%/);

  await page.getByLabel('Movimento').selectOption('off');
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'off');

  await page.getByRole('button', { name: 'Abrir modal' }).click();
  await expect(page.getByRole('dialog', { name: 'Modal fictício' })).toBeVisible();
  await page.getByRole('button', { name: 'Fechar', exact: true }).click();

  await page.screenshot({
    path: 'docs/implementacao/evidencias/ui1204-playground-dark.png',
    fullPage: true,
  });

  await page.setViewportSize({ width: 320, height: 720 });
  await page.reload();
  await expect(page.getByRole('heading', { name: 'Playground do Design System' })).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= document.documentElement.clientWidth,
    ),
  ).toBe(true);
});
