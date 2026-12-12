import { expect, test, type Page } from '@playwright/test';

/** The board is a canvas, so moves are clicks at the centre of a cell. */
async function clickCell(page: Page, cell: number) {
  const canvas = page.locator('canvas');
  const box = (await canvas.boundingBox())!;
  await canvas.click({
    position: {
      x: ((cell % 3) + 0.5) * (box.width / 3),
      y: (Math.floor(cell / 3) + 0.5) * (box.height / 3),
    },
  });
}

const status = (page: Page) => page.getByRole('status');

/** X takes the top row while O plays the middle row. */
const WINNING_MOVES = [0, 3, 1, 4, 2];

test('same-device match can be won and replayed', async ({ page }) => {
  await page.goto('/games/tic-tac-toe/play?mode=local');
  await expect(status(page)).toHaveText(/turn$/);

  for (const cell of WINNING_MOVES) await clickCell(page, cell);

  await expect(status(page)).toHaveText(/wins!$/);
  await page.getByRole('button', { name: 'Play again' }).click();
  await expect(status(page)).toHaveText(/turn$/);
});

test('a friend can join from the invite link and play', async ({ page, browser }) => {
  await page.goto('/games/tic-tac-toe/play?mode=online');
  await expect(status(page)).toHaveText(/Waiting/);
  const inviteUrl = await page.getByLabel('Invite link').inputValue();

  const context = await browser.newContext();
  const friend = await context.newPage();
  await friend.goto(inviteUrl);
  await expect(status(friend)).toHaveText(/turn$/);
  await expect(status(page)).toHaveText(/turn$/);

  const hostStarts = (await status(page).textContent()) === 'Your turn';
  const [first, second] = hostStarts ? [page, friend] : [friend, page];

  for (const [index, cell] of WINNING_MOVES.entries()) {
    const player = index % 2 === 0 ? first : second;
    await expect(status(player)).toHaveText('Your turn');
    await clickCell(player, cell);
  }

  await expect(status(first)).toHaveText('You win!');
  await expect(status(second)).toHaveText(/wins!$/);
  await context.close();
});
