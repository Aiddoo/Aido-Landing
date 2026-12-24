import { expect } from '@playwright/test';

import { test } from './support/visitor';

test('첫 화면의 할 일을 누르면 발도장이 지워지고 다시 찍힌다', async ({ page }) => {
  await page.goto('/ko');
  const checkbox = page.getByRole('button', { name: '발도장 찍기' });
  await expect(checkbox).toHaveAttribute('aria-pressed', 'true');
  await checkbox.click();
  await expect(checkbox).toHaveAttribute('aria-pressed', 'false');
  await checkbox.press('Space');
  await expect(checkbox).toHaveAttribute('aria-pressed', 'true');
});

test('고양이를 고르면 내 프로필이 바뀌고 화살표 키로도 고른다', async ({ page }) => {
  await page.goto('/ko');
  const cats = page.getByRole('radiogroup', { name: '프로필 고양이 고르기' });
  await expect(cats.getByRole('radio')).toHaveCount(9);
  const selected = cats.getByRole('radio', { checked: true });
  const [first, second] = await cats.getByRole('radio').allInnerTexts();
  await expect(selected).toHaveText(first ?? '');
  await selected.press('ArrowRight');
  await expect(selected).toHaveText(second ?? '');
  await cats.getByRole('radio').last().click();
  await expect(cats.getByRole('radio').last()).toBeChecked();
});

test('AI 예시 문장을 고르면 정리된 할 일이 바뀐다', async ({ page }) => {
  await page.goto('/ko');
  const examples = page.getByRole('radiogroup', { name: '할 일로 정리되는 예시' });
  const result = examples.locator('xpath=following-sibling::p');
  const before = await result.innerText();
  await examples.getByRole('radio').nth(1).click();
  await expect(result).not.toHaveText(before);
});

test('기능 화면 탭은 화살표 키로 옮기고 고른 화면만 보여 준다', async ({ page }) => {
  await page.goto('/ko/features');
  const tabs = page.getByRole('tab');
  const panels = page.getByRole('tabpanel');
  const title = await panels.getByRole('heading').innerText();
  await tabs.first().focus();
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('Enter');
  await expect(tabs.nth(1)).toHaveAttribute('aria-selected', 'true');
  await expect(panels).toHaveCount(1);
  await expect(panels.getByRole('heading')).not.toHaveText(title);
});

test('패치노트는 고른 종류가 있는 업데이트만 남긴다', async ({ page }) => {
  await page.goto('/ko/patch-notes');
  const categories = page.locator('[data-category]:visible');
  const all = await categories.count();
  await page.getByRole('radio', { name: '수정' }).check();
  await expect(page.locator('[data-category]:not([data-category=bugFixes]):visible')).toHaveCount(
    0,
  );
  expect(await categories.count()).toBeGreaterThan(0);
  await page.getByRole('radio', { name: '전체' }).check();
  await expect(categories).toHaveCount(all);
});

test('복사가 막히면 직접 고를 수 있는 글상자를 열어 준다', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: () => Promise.reject(new Error('denied')) },
    });
    document.execCommand = () => false;
  });
  await page.goto('/ko/patch-notes');
  await page.locator('[data-slot=copy-update-summary]').click();
  const textarea = page.getByRole('textbox');
  await expect(textarea).toBeFocused();
  await expect(textarea).toHaveAttribute('readonly', '');
});
