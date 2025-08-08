import { test, expect } from '@playwright/test';

test('LPAD Account Delete', async ({ page }) => {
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
  await page.getByRole('searchbox', { name: 'Search: ' }).fill('allen');
  await page.getByRole('searchbox', { name: 'Search: ' }).press('Enter');
  await expect(page.locator('#AccountListTable')).toContainText('Allen QADAC_4 Edited');
  await page.locator('tr:has-text("Allen QADAC_4 Edited")').locator('#nested-menu').first().click();
  await page.getByText('Account Status', { exact: true }).click();
  await page.getByRole('link', { name: 'Delete' }).click();
  await expect(page.locator('#alert-dialog-description')).toContainText('Are you sure you want to delete account?');
  await page.getByRole('button', { name: 'Yes' }).click();
  await page.waitForTimeout(2000);
  await expect(page.getByRole('alert')).toContainText('Account has been successfully deleted.');
 // await page.waitForTimeout(4000);
  await page.getByRole('button', { name: 'Ok' }).click();
})