import { test, expect } from '@playwright/test';

// Use storage state specifically for this test only
test.use({ storageState: 'storageState.json' });

  test('AD Login', async ({ page }) => {
    // Skip login page entirely - storage state handles authentication
    // Go directly to the authenticated app
    await page.goto('https://auth-beta.azurewebsites.net/Login');
   // await page.getByRole('textbox', { name: 'Email' }).fill('amathew1@dacgroup.com');
    //await page.getByRole('button', { name: 'Next' }).click();
    
    // Wait for page to load after login
    await page.waitForLoadState('networkidle');
    await page.screenshot({ path: 'ad-login.png', fullPage: true });
    await page.close();
  });
