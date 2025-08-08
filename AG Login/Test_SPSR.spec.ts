import { test, expect } from '@playwright/test';
import { assert } from 'console';

test('single profile single resource', async ({ page }) => {
  await page.goto('https://auth-beta.azurewebsites.net/Login?Clientid=dfbed3f8-c6ab-4f8e-8e1a-31ad5583cc86&redirectUri=https%3A%2F%2Ftransparensee-dashboard-beta.azurewebsites.net%2FAuthGuard%2FLogin%3FreturnURl%3D%2FNewDashboard');
  await page.getByRole('textbox', { name: 'Email' }).fill('allenmath04@gmail.com');
  await page.getByRole('button', { name: 'Next' }).click();
  await page.locator('#i0118').fill('DACexternal07!');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await page.getByRole('button', { name: 'Yes' }).click();
  await page.waitForLoadState('networkidle');  // Wait until no network activity
  expect(page.url()).toContain('https://transparensee-dashboard-beta.azurewebsites.net/NewDashboard');
  await page.screenshot({ path: 'spsr.png', fullPage: true });
  await page.close();
});