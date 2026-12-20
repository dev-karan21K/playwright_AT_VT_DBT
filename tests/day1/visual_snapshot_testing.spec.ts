import test, { expect } from '@playwright/test';

test('visual test', async({page}) => {
    await page.goto('https://demowebshop.tricentis.com/')

    // method 1
    // expect(await page.screenshot()).toMatchSnapshot('homepage')

    // compare snapshot of the element
    // const logo = page.locator('img[alt="Tricentis Demo Web Shop"]')
    // expect(await logo.screenshot()).toMatchSnapshot('logo.png')

    // method 2
    await expect(page).toHaveScreenshot()
})