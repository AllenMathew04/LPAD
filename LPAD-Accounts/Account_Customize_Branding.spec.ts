import { test, expect } from '@playwright/test';

test('Account Customize Branding', async ({ page }) => {
  await page.goto('https://auth-beta.azurewebsites.net/Login');
  await page.getByRole('textbox', { name: 'Email' }).fill('allenmath07@aol.com');
  await page.getByRole('button', { name: 'Next' }).click();
  await page.locator('#i0118').fill('DACexternal07!');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await page.getByRole('button', { name: 'Yes' }).click();
  await page.getByRole('button', { name: 'View' }).click();
  await page.waitForTimeout(5000);
  await page.locator("a[href='/Accounts/AccountsIndex']").click();
  await page.getByRole('searchbox', { name: 'Search: ' }).click();
  await page.getByRole('searchbox', { name: 'Search: ' }).fill('13727612');
  await page.getByRole('searchbox', { name: 'Search: ' }).press('Enter');
  await expect(page.locator('#AccountListTable')).toContainText('Account customize branding');
  await page.locator('tr').filter({ hasText: "Account customize branding" }).locator('#nested-menu').first().click();
  await page.getByRole('link', { name: 'Account Customized Branding' }).click();
  await page.locator('input[name="subjectline"]').click();
  await page.locator('input[name="subjectline"]').fill('Hi, Welcome to DAC Group.');
  await page.locator('textarea[name="subjectbody"]').click();
  await page.locator('textarea[name="subjectbody"]').fill('We are thrilled to invite you to our group event. ');
  await page.getByRole('textbox', { name: 'Please enter phone number' }).click();
  await page.getByRole('textbox', { name: 'Please enter phone number' }).fill('9878765545');
  await page.getByRole('textbox', { name: 'Please enter member\'s email' }).click();
  await page.getByRole('textbox', { name: 'Please enter member\'s email' }).fill('allenmath07@aol.com');
  await page.locator('#btn_sc').click();
  await page.waitForTimeout(3000);
  await expect(page.getByRole('dialog')).toContainText('Save Success');
  await page.waitForTimeout(3000);
  await page.getByRole('button', { name: 'OK' }).click();
  await expect(page.getByRole('textbox', { name: 'Please enter phone number' })).toHaveValue('9878765545');
  await expect(page.getByRole('textbox', { name: 'Please enter member\'s email' })).toHaveValue('allenmath07@aol.com');
})