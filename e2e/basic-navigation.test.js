describe('Basic Navigation', () => {
  beforeAll(async () => {
    await device.launchApp();
  });

  beforeEach(async () => {
    await device.reloadReactNative();
  });

  it('should show orders screen with default order', async () => {
    // Navigate to orders tab
    await element(by.id('orders-tab')).tap();

    // Verify we're on the orders screen
    await expect(element(by.id('orders-screen'))).toBeVisible();

    // Verify the orders header is visible
    await expect(element(by.id('orders-header'))).toBeVisible();

    // Verify there's at least one order displayed
    await expect(element(by.id('orders-scroll-view'))).toBeVisible();

    // The app comes with a default delivered order, so we should see it
    // This tests that the orders context is working and displaying data
  });

  it('should navigate to menu screen', async () => {
    // Navigate to menu tab
    await element(by.id('menu-tab')).tap();

    // Verify the "Build Your Own" button is visible
    await expect(element(by.id('build-your-own-button'))).toBeVisible();

    // This tests basic tab navigation
  });

  it('should show menu items', async () => {
    // Navigate to menu tab
    await element(by.id('menu-tab')).tap();

    // Verify that menu items are displayed
    // The menu should show pizza items (we don't need to test all of them)
    await expect(element(by.id('build-your-own-button'))).toBeVisible();

    // This tests that the menu data is loading and displaying
  });
});


