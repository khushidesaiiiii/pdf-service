export const generatePdfFromHtml = async (
  playwright,
  chromium,
  html,
  options = {},
) => {
  let browser;
  try {
    browser = await playwright.launch({
      args: chromium.args,
      executablePath: await chromium.executablePath(),
      headless: true,
    });

    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: "domcontentloaded" });
    await page.emulateMedia({ media: "screen" });
    await page.waitForLoadState("networkidle", { timeout: 15000 });

    const defaultFooter = `
      <div style="font-size: 10px; width: 100%; display: flex; justify-content: space-between; padding: 0 20px; color: #bbb; font-family: Arial, sans-serif;">
        <div>${options.footerText || `Generated on ${new Date().toLocaleDateString("en-GB")}`}</div> 
        <div>Page <span class="pageNumber"></span> of <span class="totalPages"></span></div>
      </div>`;

    const defaultHeader = `
      <div style="font-size: 10px; width: 100%; text-align: right; padding: 0 20px; color: #bbb; font-family: Arial, sans-serif;">
        ${options.headerText || ""}
      </div>`;

    // Logic:
    // 1. If user explicitly sets displayHeaderFooter to false, hide it.
    // 2. Otherwise, if they provide a template, text, OR we use our defaults, show it.

    const displayHeaderFooter = options.displayHeaderFooter !== false;

    const pdfBuffer = await page.pdf({
      format: options.format || "A4",
      printBackground: true,
      displayHeaderFooter: displayHeaderFooter,
      headerTemplate: options.headerTemplate || defaultHeader,
      footerTemplate: options.footerTemplate || defaultFooter,
      margin: options.margin || {
        top: "40px",
        right: "20px",
        bottom: "60px",
        left: "20px",
      },
      ...options,
    });

    return pdfBuffer;
  } finally {
    if (browser && browser.isConnected()) await browser.close();
  }
};
