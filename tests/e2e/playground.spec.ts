import { expect, test } from '@playwright/test';

test.setTimeout(90_000);

test('Playground aplica preferências e estados sem executar comandos', async ({ page }) => {
  await page.goto('/dev/playground');
  await expect(page.getByRole('heading', { name: 'Playground do Design System' })).toBeVisible();
  console.log(
    await page.evaluate(() =>
      [...document.querySelectorAll<HTMLElement>('body *')]
        .filter((element) => element.scrollWidth > element.clientWidth + 1)
        .slice(0, 20)
        .map((element) => ({
          className: element.className,
          text: element.textContent?.trim().slice(0, 40),
          width: element.getBoundingClientRect().width,
          left: element.getBoundingClientRect().left,
          right: element.getBoundingClientRect().right,
        })),
    ),
  );
  await expect(
    page
      .getByRole('list', { name: 'Inventário de componentes fundamentais' })
      .getByRole('listitem'),
  ).toHaveCount(45);

  await page.getByRole('combobox', { name: 'Tema', exact: true }).selectOption('dark');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

  await page.getByRole('combobox', { name: 'Densidade', exact: true }).selectOption('comfort');
  await expect(page.locator('html')).toHaveAttribute('data-density', 'comfort');

  await page.getByRole('combobox', { name: 'Texto', exact: true }).selectOption('150');
  await expect(page.locator('html')).toHaveAttribute('style', /150%/);

  await page.getByRole('combobox', { name: 'Movimento', exact: true }).selectOption('reduced');
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'reduced');

  await page.getByRole('combobox', { name: 'Movimento', exact: true }).selectOption('off');
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'off');

  await page.getByRole('button', { name: 'Abrir modal' }).click();
  await expect(page.getByRole('dialog', { name: 'Modal fictício' })).toBeVisible();
  await page.getByRole('button', { name: 'Fechar', exact: true }).click();

  await page.screenshot({
    path: 'docs/implementacao/evidencias/ui1204-playground-dark.png',
    fullPage: true,
  });
  await page.setViewportSize({ width: 1920, height: 1080 });
  await page.screenshot({
    path: 'docs/implementacao/evidencias/ui1204-playground-1920x1080.png',
    fullPage: true,
  });

  await page.setViewportSize({ width: 320, height: 720 });
  await expect(page.getByRole('heading', { name: 'Playground do Design System' })).toBeVisible();
  await page.screenshot({
    path: 'docs/implementacao/evidencias/ui1204-playground-320x720.png',
    fullPage: true,
  });
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= document.documentElement.clientWidth,
    ),
  ).toBe(true);
});
