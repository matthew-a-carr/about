import { expect, type Page } from '@playwright/test';

export const sections = [
  { label: 'Hello', id: 'main-content' },
  { label: 'Building', id: 'building' },
  { label: 'About', id: 'about' },
  { label: 'Toolbox', id: 'skills' },
  { label: 'Now', id: 'current' },
  { label: 'Say hi', id: 'contact' },
] as const;

export const gotoHome = async (page: Page, path = '/') => {
  const response = await page.goto(path);

  expect(response?.ok()).toBeTruthy();
  await expect(page.locator('main')).toBeVisible();
};
