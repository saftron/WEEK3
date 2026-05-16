import {test, expect} from '@playwright/test';

test('Decathlon', async ({ page }) => {


    await page.goto('https://www.decathlon.in/'); // Navigate to the Decathlon website
    //Verify the user is navigated to the Decathlon home page
    const pageTitle = await page.title();
    expect(pageTitle).toBe('Buy Sporting Goods, Sportswear and Equipments | Download App');
    //Click on the Search icon on the home page
    const searchIcon = await page.locator('//input[@data-test-id="search-input-desktop:container"]');
    await searchIcon.click();
    //Verify the search input field is enabled
    await expect.soft(searchIcon).toBeEnabled();
    await searchIcon.fill('shoes'); // Type "shoes" in the search input field
    //  Press Enter to search the product
    await searchIcon.press('Enter');
    //Capture and print the page title in the console
    const shoesPageTitle = await page.title();
    await expect.soft(shoesPageTitle).toBe('Search | shoes');
    //Verify the page title is displayed as "Search | shoes"
    console.log('Search Page Title:', shoesPageTitle);
    // Click on the "Running" category filter
    await page.locator('//span[@data-test-id="title:Category"]').click();
    await page.locator("//label[@data-test-id='filter-item-nature_id_en-Sport Shoes']").click();
    //Click on the "Men" gender filter
    await page.locator('//span[@data-test-id="title:Gender"]').click();
    await page.locator("input[data-test-id='filter-checkbox-gender_id_en-MEN']").click();
    //Click on the shoe size filter "UK 10.5"
    await page.locator('//span[@data-test-id="title:Size"]').click();
    await page.locator("//label[@data-test-id='filter-item-indian_size-UK 10.5 - EU 45']").click();
    //Click on the Sort option and select "Price: Low to High"
    await page.locator('//button[@data-test-id="sort-bar-desktop:dropdown-button"]').click();
    await page.getByRole('option', { name: 'Price (low → high) ' }).click();

    //Click on the first product from the displayed product list
    await page.locator('//div[@data-test-id="product-card:container"]').first().click();

    //Select the shoe size "UK 10.5 - EU 45" on the product detail page
    const buttonSize = await page.getByRole('button', { name: 'Select size 10.5' });
    if (await buttonSize.isEnabled()) {
        await buttonSize.click();
    } else {
        await page.getByRole('button', { name: 'Select Men Running Shoes Everyday Shoes with Cushioning, Ekiden One - Grey' }).click();
        await buttonSize.click();
    }

    // Click on the "Add to Cart" button
    await page.getByRole('button', { name: 'Add to cart' }).click(); 

    // Click on Cart option
    await page.locator('//a[@data-test-id="header-desktop:cart-icon"]').click();

    // Fetch the total cart value
    const totalCartValue = await page.locator('//div[@data-test-id="cart:cart-checkout-total-cart-value""]');

    // Print the total cart amount in the console
    console.log('Total Cart Value:', totalCartValue);

    //Take screenshot of the cart page and save it as "cart.png"
    await page.screenshot({ path: 'cart.png', fullPage: true });

   
}) 