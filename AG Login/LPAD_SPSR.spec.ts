import { test, expect } from '@playwright/test';
import { assert } from 'console';

test('LPAD Single Profile Single Resource', async ({ page }) => {
  await page.goto('https://auth-beta.azurewebsites.net/Login?clientId=2b837c68-90a9-45d8-8531-1cc74ce3ccce&redirectUri=https://dac-map-beta.azurewebsites.net/AuthGuard/Login');
  await page.getByRole('textbox', { name: 'Email' }).fill('allenmath04@aol.com');
  await page.getByRole('button', { name: 'Next' }).click();
  await page.locator('#i0118').fill('DACexternal07!');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await page.getByRole('button', { name: 'Yes' }).click();
  
  // Wait for OAuth redirect flow to complete and reach the dashboard
  await page.waitForURL('**/HomesIndex*', { timeout: 60000 });
  //await page.waitForLoadState('domcontentloaded');
  //await page.waitForTimeout(3000); // Give page time to render
  
  expect(page.url()).toContain('dac-map-beta.azurewebsites.net/Homes/HomesIndex');
  await page.screenshot({ path: 'Lpadspsr.png', fullPage: false });
  await page.close();
});