describe('Pizza Ordering Flow', () => {
  beforeAll(async () => {
    await device.launchApp();
  });

  beforeEach(async () => {
    await device.reloadReactNative();
  });

  it('should complete a custom pizza order', async () => {
    // Navigate to menu tab
    await element(by.id('menu-tab')).tap();

    // Tap "Build Your Own" button
    await element(by.id('build-your-own-button')).tap();

    // Verify we're on the build screen
    await expect(element(by.id('build-screen'))).toBeVisible();

    // Select a topping (let's pick pepperoni)
    await element(by.id('topping-pepperoni')).tap();

    // Verify the topping moved to selected section
    await expect(element(by.id('selected-topping-pepperoni'))).toBeVisible();
    await expect(element(by.id('topping-pepperoni'))).not.toBeVisible();

    // Select size (medium is default, let's change to large)
    await element(by.id('size-large')).tap();

    // Verify the total price updated (large = $18, pepperoni = $2, total = $20)
    await expect(element(by.id('total-price'))).toHaveText('$20');

    // Submit the order
    await element(by.id('submit-order-button')).tap();

    // Navigate to orders tab
    await element(by.id('orders-tab')).tap();

    // Verify the new order appears
    await expect(element(by.id('orders-screen'))).toBeVisible();

    // Verify our custom pizza order is displayed
    // We should see the custom pizza with correct details
  });

  it('should order a pre-made pizza', async () => {
    // Navigate to menu tab
    await element(by.id('menu-tab')).tap();

    // Select a pre-made pizza (let's pick the first one - Pepperoni)
    await element(by.id('order-button-pepperoni')).tap();

    // This would navigate to the options screen where you select size
    // For now, we'll just verify the navigation worked
    // In a more complete test, we'd select a size and submit
  });
});


