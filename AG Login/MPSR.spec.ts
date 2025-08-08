import { test, expect } from '@playwright/test';

test('Multiple Profile Single Resource', async ({ page }) => {
  await page.goto('https://auth-beta.azurewebsites.net/Login?Clientid=dfbed3f8-c6ab-4f8e-8e1a-31ad5583cc86&redirectUri=https%3A%2F%2Ftransparensee-dashboard-beta.azurewebsites.net%2FAuthGuard%2FLogin%3FreturnURl%3D%2FNewDashboard');
  await page.getByRole('textbox', { name: 'Email' }).fill('allenmnw@yahoo.co.in');
  await page.getByRole('button', { name: 'Next' }).click();
  await page.locator('#i0118').fill('DACexternal07!');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await page.getByRole('button', { name: 'Yes' }).click();
  await page.waitForTimeout(6000);
await expect(page.getByRole('heading')).toContainText('TSEE Dashboard profiles');
  
  // Take screenshot after profiles page is loaded
  await page.screenshot({ path: 'mpsr.png', fullPage: true });
  
  // Verify there are multiple rows with view buttons
  const viewButtons = page.getByRole('button', { name: /view/i }); // Case-insensitive "view"
  await expect(viewButtons.first()).toBeVisible({ timeout: 10000 });
  const count = await viewButtons.count();
  expect(count).toBeGreaterThan(1); // Verify more than 1 row

  await expect(page.getByRole('list')).toContainText('1 resource');
  await page.getByRole('listitem').filter({ hasText: 'QA_MPSRAccess: AccountOwner1' }).getByRole('button').click();
  
  // Wait for OAuth redirect flow to complete and reach the dashboard
  await page.waitForURL('**/NewDashboard', { timeout: 60000 });
  await page.waitForLoadState('networkidle');
  
  // Wait for banner to load and verify content
  await expect(page.getByRole('banner')).toBeVisible({ timeout: 30000 });
  await expect(page.getByRole('banner')).toContainText('24hrFitnessBeta');

  await page.close();
});