import { test, expect } from '@playwright/test';

test('Non AD Login', async ({ page }) => {
  await page.goto('https://auth-beta.azurewebsites.net/Login');
  await page.getByRole('textbox', { name: 'Email' }).click();
  await page.getByRole('textbox', { name: 'Email' }).fill('allenmath04@gmail.com');
  await page.getByRole('button', { name: 'Next' }).click();
  await page.locator('#i0118').fill('DACexternal07!');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await page.getByRole('button', { name: 'Yes' }).click();
  await page.waitForTimeout(3000);
  await page.screenshot({ path: 'non-ad-login.png', fullPage: true });
  await page.close();
});