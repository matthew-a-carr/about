import { expect, type Page } from '@playwright/test';

export const sections = [
  { id: 'intro', heading: 'Matthew Carr' },
  { id: 'building', heading: "What I'm building" },
  { id: 'about', heading: 'How I work' },
  { id: 'skills', heading: 'Technical skills' },
  { id: 'current', heading: 'Out of office' },
] as const;

export const gotoHome = async (page: Page, path = '/') => {
  const response = await page.goto(path);

  expect(response?.ok()).toBeTruthy();
  await expect(page.locator('main')).toBeVisible();
};
