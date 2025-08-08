import { test, expect } from '@playwright/test';

test('LPAD Account Create and Manage', async ({ page }) => {
  await page.goto('https://auth-beta.azurewebsites.net/Login');
  await page.getByRole('textbox', { name: 'Email' }).fill('allenmath07@aol.com');
  await page.getByRole('button', { name: 'Next' }).click();
  await page.locator('#i0118').fill('DACexternal07!');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await page.getByRole('button', { name: 'Yes' }).click();
  await page.getByRole('button', { name: 'View' }).click();
  await page.waitForTimeout(5000);
  await page.locator("a[href='/Accounts/AccountsIndex']").click();
  await page.getByRole('link', { name: ' Create Account' }).click();
  await page.waitForLoadState('load', { timeout: 30000 });
  await page.getByRole('textbox', { name: 'Account Name' }).click();
  await page.getByRole('textbox', { name: 'Account Name' }).fill('Allen QADAC_4');
  await page.locator('#select_countryName').selectOption('IN');
  await page.waitForTimeout(2000);
  await page.waitForSelector('#txt_addressName', { timeout: 15000 });
  await page.waitForSelector('#stateProvince', { timeout: 10000 });
  
  await page.locator('#txt_addressName').fill('Nattakom');
  await page.getByRole('textbox', { name: 'City' }).click();
  await page.getByRole('textbox', { name: 'City' }).fill('Kottayam');
  await page.locator('#stateProvince').selectOption('KL');
  await page.getByRole('textbox', { name: 'ZIP/Postal Code' }).click();
  await page.getByRole('textbox', { name: 'ZIP/Postal Code' }).fill('686101');
  await page.getByRole('textbox', { name: 'Phone Number' }).click();
  await page.getByRole('textbox', { name: 'Phone Number' }).fill('3546728897');
  await page.getByRole('button', { name: 'Save' }).click();
  
  // Wait for dialog to appear first, then check its content
  //await page.waitForSelector('[role="dialog"], .dialog, .modal', { timeout: 15000 });
  await page.waitForTimeout(5000);
  await expect(page.getByRole('dialog')).toContainText('Account information successfully saved');
  await page.getByRole('button', { name: 'OK' }).click();
  await page.getByRole('textbox', { name: 'Account Name' }).click();
  await page.getByRole('textbox', { name: 'Account Name' }).fill('Allen QADAC_4 Edited');
  await page.locator('#select_BusinessUnit').selectOption('eec3d51b-78b2-41a5-88e2-17b6c19160e7');
  await page.getByRole('textbox', { name: 'City' }).fill('Kottayam Town');
  await page.getByRole('textbox', { name: 'Phone Number' }).click();
  await page.getByRole('textbox', { name: 'Phone Number' }).fill('9495378898');
  await page.getByRole('button', { name: 'Save' }).click();
  
  // Wait for update dialog to appear first, then check its content
  
  await page.waitForTimeout(5000);
  await expect(page.getByRole('dialog')).toContainText('Account has been successfully updated.');
  await page.getByRole('button', { name: 'OK' }).click();
  await expect(page.getByRole('textbox', { name: 'Account Name' })).toHaveValue('Allen QADAC_4 Edited');
});