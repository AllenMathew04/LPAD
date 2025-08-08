import { test, expect } from '@playwright/test';

// Use storage state specifically for this test only
test.use({ storageState: 'storageState.json' });

test('Multiple Profile Multiple Resource', async ({ page }) => {
  // Navigate to login page - storage state will handle authentication automatically
  await page.goto('https://auth-beta.azurewebsites.net/Login?Clientid=dfbed3f8-c6ab-4f8e-8e1a-31ad5583cc86&redirectUri=https%3A%2F%2Ftransparensee-dashboard-beta.azurewebsites.net%2FAuthGuard%2FLogin%3FreturnURl%3D%2FNewDashboard');
    await page.getByRole('textbox', { name: 'Email' }).fill('amathew1@dacgroup.com');
    await page.getByRole('button', { name: 'Next' }).click();
  // Wait for automatic authentication via storage state
  await page.waitForLoadState('networkidle');
await expect(page.getByRole('heading')).toContainText('TSEE Dashboard profiles');
  await page.waitForTimeout(3000);
  // Take screenshot after profiles page is loaded
  await page.screenshot({ path: 'profiles-page.png', fullPage: true });
  
  // Verify there are multiple rows with view buttons
  const viewButtons = page.getByRole('button', { name: /view/i }); // Case-insensitive "view"
  await expect(viewButtons.first()).toBeVisible({ timeout: 10000 });
  const count = await viewButtons.count();
  expect(count).toBeGreaterThan(1); // Verify more than 1 row
  
  await expect(page.getByRole('list')).toContainText('3 resources');
  await page.getByRole('listitem').filter({ hasText: 'HenryAccess: AccountOwner3' }).getByRole('button').click();
  await expect(page.getByRole('heading')).toContainText('Resources');
  
  // Wait for resources page to fully load before taking screenshot
  await page.waitForTimeout(2000); 
  
  // Take screenshot after user lands on resources page
  await page.screenshot({ path: 'resources-page.png', fullPage: true });
  
    // Verify there are multiple rows with select buttons
    const selectButtons = page.getByRole('button', { name: /select/i }); // Case-insensitive "select"
    await expect(selectButtons.first()).toBeVisible({ timeout: 10000 });
    const selectCount = await selectButtons.count();
    expect(selectCount).toBeGreaterThan(1); // Verify more than 1 row
    
  await page.getByRole('listitem').filter({ hasText: '24hrFitnessBetaSELECT' }).getByRole('button').click();
  
  // Wait for OAuth redirect flow to complete and reach the dashboard
  await page.waitForURL('**/NewDashboard', { timeout: 60000 });
  await page.waitForLoadState('networkidle');
  
  // Wait for banner to load and verify content
  await expect(page.getByRole('banner')).toBeVisible({ timeout: 30000 });
  await expect(page.getByRole('banner')).toContainText('24hrFitnessBeta');
  await page.close();
});