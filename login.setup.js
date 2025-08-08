nimport { chromium } from '@playwright/test';

(async () => {
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();
  await page.goto('https://auth-beta.azurewebsites.net/Login');
  //await page.waitForTimeout(60000);
  await page.getByRole('textbox', { name: 'Email' }).click();
  await page.getByRole('textbox', { name: 'Email' }).fill('amathew1@dacgroup.com');
  await page.getByRole('button', { name: 'Next' }).click();
  await page.getByRole('textbox', { name: 'Enter the password for' }).click();
  await page.getByRole('textbox', { name: 'Enter the password for' }).fill('Madridista04!');
  await page.getByRole('button', { name: 'Sign in' }).click();

  //await page.getByRole('textbox', { name: 'Email' }).fill('amathew1@dacgroup.com');
  //await page.getByRole('button', { name: 'Next' }).click();
  //await page.locator('#i0118').fill('Godislove04!');
  //await page.getByRole('button', { name: 'Sign in' }).click();
  // Pause for 15 seconds to allow manual OTP entry
  await page.waitForTimeout(30000);
  //await page.getByRole('button', { name: 'Yes' }).click();
  // Save storage state into the file
  await page.context().storageState({ path: 'storageState.json' });
  await browser.close();
})(); 