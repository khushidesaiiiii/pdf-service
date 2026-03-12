export const prepareHtmlForPdf = (elementId, options = {}) => {
  const element = document.getElementById(elementId);
  if (!element) throw new Error(`Element #${elementId} not found`);

  const {
    watermark = null,
    bootstrapUrl = "https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css",
  } = options;

  let cssText = "";
  for (const sheet of document.styleSheets) {
    try {
      const rules = sheet.cssRules;
      if (rules) {
        for (const rule of rules) cssText += rule.cssText;
      }
    } catch (e) {
      /* CORS handling */
    }
  }

  const watermarkHtml = watermark
    ? `
    <div style="position:fixed; top:50%; left:50%; transform:translate(-50%, -50%) rotate(-45deg); 
                font-size:80px; color:rgba(200,200,200,0.1); z-index:-1000; font-weight:bold; 
                text-transform:uppercase; white-space:nowrap; pointer-events:none;">
      ${watermark}
    </div>`
    : "";

  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="UTF-8" />
        <link rel="stylesheet" href="${bootstrapUrl}">
        <style>${cssText}</style>
      </head>
      <body>
        ${watermarkHtml}
        ${element.outerHTML}
      </body>
    </html>`;
};
