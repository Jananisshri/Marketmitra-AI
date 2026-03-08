import { chromium } from 'playwright';

(async () => {
    const browser = await chromium.launch();
    const page = await browser.newPage();
    page.on('console', msg => console.log('BROWSER LOG:', msg.text()));
    page.on('pageerror', err => console.log('BROWSER ERROR:', err.message));

    try {
        await page.goto('http://localhost:5173', { waitUntil: 'networkidle', timeout: 30000 });
        await page.waitForTimeout(2000); // Wait a bit for potential async crashes
        await page.screenshot({ path: 'C:\\Users\\janan\\.gemini\antigravity\\brain\\05e5d47d-67f7-43ff-8c6e-03b35f91295f\\debug_screenshot.png' });
    } catch (e) {
        console.log('Error during page load:', e.message);
    }

    await browser.close();
})();
