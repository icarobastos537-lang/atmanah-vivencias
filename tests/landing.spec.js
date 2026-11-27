import {expect, test} from '@playwright/test';

test('exibe a landing e seus links', async ({page}, testInfo) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/');
  await expect(page.getByRole('heading', {level: 1})).toHaveText('RESPIRE. CONECTE-SE. Floresça.');
  await expect(page.getByRole('heading', {name: 'Encontre a sua prática.'})).toBeAttached();
  await expect(page.getByRole('link', {name: 'Canais da Atmanah'})).toHaveAttribute('href', 'https://linktr.ee/Atmanah');

  const pause = page.getByRole('button', {name: 'Pausar faixa de vivências'});
  await pause.click();
  await expect(page.locator('.marquee-track')).toHaveCSS('animation-play-state', 'paused');
  await page.getByRole('button', {name: 'Retomar faixa de vivências'}).click();
  await expect(page.locator('.marquee-track')).toHaveCSS('animation-play-state', 'running');

  await page.getByRole('link', {name: 'Descubra nossas vivências'}).click();
  await expect(page).toHaveURL(/#vivencias$/);
  await page.getByRole('button', {name: 'Iniciar pausa'}).click();
  await expect(page.getByRole('status')).toHaveText('Perceba o movimento da respiração.');
  await page.getByRole('button', {name: 'Encerrar pausa'}).click();
  await expect(page.getByRole('timer')).toHaveText('1:00');

  await page.emulateMedia({reducedMotion: 'reduce'});
  await expect(page.locator('.marquee-track')).toHaveCSS('animation-name', 'none');
  await page.goto('/');
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all(Array.from(document.images, async image => {
      image.loading = 'eager';
      await image.decode();
    }));
  });
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    await page.evaluate(() => document.documentElement.clientWidth),
  );
  const hero = await page.locator('.hero').boundingBox();
  const photo = await page.locator('.hero-photo').boundingBox();
  expect(photo.y).toBe(hero.y);
  expect(photo.height).toBe(hero.height);
  await page.screenshot({path: testInfo.outputPath('landing.png'), fullPage: true, animations: 'disabled', scale: 'css'});
  expect(errors).toEqual([]);
});
