import { test, expect } from '@playwright/test';

 test('LPAD Copy Account ID', async ({ page, context }) => {
  // Grant clipboard permissions
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('https://auth-beta.azurewebsites.net/Login');
  await page.getByRole('textbox', { name: 'Email' }).fill('allenmath07@aol.com');
  await page.getByRole('button', { name: 'Next' }).click();
  await page.locator('#i0118').fill('DACexternal07!');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await page.getByRole('button', { name: 'Yes' }).click();
  await page.getByRole('button', { name: 'View' }).click();
  await page.waitForTimeout(5000);
  await page.locator("a[href='/Accounts/AccountsIndex']").click();
  await page.getByRole('searchbox', { name: 'Search: ' }).click();
  await page.getByRole('searchbox', { name: 'Search: ' }).fill('qa copy');
  await page.getByRole('searchbox', { name: 'Search: ' }).press('Enter');
  await expect(page.locator('#AccountListTable')).toContainText('QA Copy ID');
  await expect(page.locator('#AccountListTable')).toContainText('19746528');

  // Click the specific nested menu for the qa copy id account
  await page.locator('tr').filter({ hasText: "QA Copy ID" }).locator('#nested-menu').first().click();
  
  await page.getByRole('link', { name: 'Copy Account ID' }).click();
  await page.getByRole('searchbox', { name: 'Search: ' }).click();
  await page.getByRole('searchbox', { name: 'Search: ' }).fill('');
  await page.getByRole('searchbox', { name: 'Search: ' }).press('Enter');
  await page.getByRole('searchbox', { name: 'Search: ' }).fill('6bf2f5e0-b799-4ad3-a7f3-dc4d35a32615');
  await page.getByRole('searchbox', { name: 'Search: ' }).press('Enter');
  //await page.waitForTimeout(3000);
  await expect(page.locator('#AccountListTable')).toContainText('19746528');

})