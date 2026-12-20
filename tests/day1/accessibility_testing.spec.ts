import test from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Accessibility tests', () => {
    test.beforeEach(async ({page}) => {
        await page.goto('https://sdetqa.vercel.app/accessibility_test_app')
    })

    // 1. basic accessibility scan
    test('Basic accessibility scan', async({page}) => {
        const results = await new AxeBuilder({page}).analyze()
        console.log(results.violations);
    })

    test('Print Accessibility Violations', async({page}) => {
        const results = await new AxeBuilder({page}).analyze()
        console.log("Total Violations:", results.violations.length);

        for(const violation of results.violations){
            console.log(`\nrule: ${violation.id}`);
            console.log(`Impact ${violation.impact}`);
            console.log(`Description: ${violation.description}`);
        }
    })

    test('Scan Login Section Only', async({page}) => {
        const results = await new AxeBuilder({page}).include('#section-login').analyze()
        console.log(results.violations);
    })


    test('Execlude advertisement and Footer', async({page}) => {
        const results = await new AxeBuilder({page}).exclude('.ad-banner').exclude('footer').analyze()
        console.log(results.violations);
    })

    test('Scan WCAG 2.0 A and AA Rules', async({page}) => {
        const results = await new AxeBuilder({page}).withTags(['wcag2a','wcag244','wcag412']).analyze()
        console.log(results.violations);
    })

    // disable individual rules
    test('Disable color-contrast and image-alt rules', async({page}) => {
        const results = await new AxeBuilder({page}).disableRules(['color-contrast','image-alt']).analyze()
        console.log(results.violations);
    })

    test('Export Accessibility report', async({page}, testInfo) => {
        const results = await new AxeBuilder({page}).analyze()
        await testInfo.attach('AccessibilityReport.json', {
            body: JSON.stringify(results),
            contentType: 'application/json'
        })
        console.log('Accessibility report attached successfully');
    })
})