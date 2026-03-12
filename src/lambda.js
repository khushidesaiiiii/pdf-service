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

    const hasHeaderFooter = !!(
      options.headerTemplate || options.footerTemplate
    );

    const pdfBuffer = await page.pdf({
      format: options.format || "A4",
      printBackground: true,
      displayHeaderFooter: hasHeaderFooter,
      headerTemplate: options.headerTemplate || "<div></div>",
      footerTemplate: options.footerTemplate || "<div></div>",
      margin: options.margin || {
        top: "20px",
        right: "20px",
        bottom: "20px",
        left: "20px",
      },
      ...options,
    });

    return pdfBuffer;
  } finally {
    if (browser) await browser.close();
  }
};
