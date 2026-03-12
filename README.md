
# pdf-service

A high-performance, unified HTML-to-PDF bridge designed specifically for **React** and **AWS Lambda**.

Generate pixel-perfect PDFs by scraping live browser styles and rendering them serverless using Playwright. Perfect for invoices, receipts, and reports in modern e-commerce stacks.

---

## 🚀 Features

* **🎨 CSS Injection:** Automatically scrapes active CSS rules from your React app to ensure the PDF matches your UI exactly.
* **☁️ Serverless Optimized:** Designed to run in AWS Lambda using `@sparticuz/chromium`.
* **🛡️ Highly Configurable:** - **Optional Watermarks:** Toggle diagonal background text on or off.
* **Custom Header/Footer:** Full support for Playwright's templating (page numbers, dates).
* **Flexible Layouts:** Support for A4, Legal, Letter, and custom margins.


* **🪶 Modular Design:** Client logic and Server logic are exported separately to keep your bundles small.

---

## 📦 Installation

```bash
npm install evara-pdf-service

```

*Note: You must have `playwright-core` and `@sparticuz/chromium` installed in your Lambda environment.*

=> To install `playwright-core` and `@sparticuz/chromium` in lambda enviornment, I would suggest using Lambda Layers.

---

## 🛠️ Usage

### 1. Client-Side (React/Browser)

Use `prepareHtmlForPdf` to capture your component.

```javascript
import { prepareHtmlForPdf } from 'pdf-service/client';

const handleDownload = async () => {
  // Capture element. Watermark is optional.
  const html = prepareHtmlForPdf('invoice-id', {
    watermark: 'PAID', // Set to null or omit if not needed
  });

  const response = await fetch('YOUR_LAMBDA_URL', {
    method: 'POST',
    body: JSON.stringify({ 
      html,
      options: { format: 'A4' } 
    })
  });
};

```

### 2. Server-Side (AWS Lambda)

Use `generatePdfFromHtml` to render the buffer.

```javascript
import { generatePdfFromHtml } from 'pdf-service/lambda';
import chromium from "@sparticuz/chromium";
import { chromium as playwright } from "playwright-core";

export const handler = async (event) => {
  const { html, options } = JSON.parse(event.body);

  const pdfBuffer = await generatePdfFromHtml(
    playwright, 
    chromium, 
    html, 
    options 
  );
  
  // Upload pdfBuffer to S3...
};

```

---

## 🌟 Full Customization Example

This example demonstrates an advanced setup with a custom footer and page numbering.

```javascript
// React Client Code
const html = prepareHtmlForPdf('printable-area', {
  watermark: 'OFFICIAL' 
});

const pdfOptions = {
  format: 'A4',
  margin: { top: '60px', bottom: '60px' },
  headerTemplate: `<div style="font-size:10px; margin-left:20px;">Evara Invoice</div>`,
  footerTemplate: `
    <div style="font-size: 10px; width: 100%; text-align: center;">
      Page <span class="pageNumber"></span> of <span class="totalPages"></span>
    </div>`
};

// Send html and pdfOptions to your Lambda...

```

---

## ⚙️ Configuration Options

### `prepareHtmlForPdf(elementId, options)`

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `watermark` | `string` | `null` | Optional text for diagonal background. If null, no watermark is rendered. |
| `bootstrapUrl` | `string` | `CDN Link` | Link to external CSS if required for rendering. |

### `generatePdfFromHtml(playwright, chromium, html, options)`

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `format` | `string` | `A4` | Page size (A4, Letter, Legal, etc.). |
| `headerTemplate` | `HTML` | `none` | HTML for header. Automatically enables `displayHeaderFooter`. |
| `footerTemplate` | `HTML` | `none` | HTML for footer. Automatically enables `displayHeaderFooter`. |
| `margin` | `object` | `20px all` | Object with `top`, `bottom`, `left`, `right`. |

### 📑 Header & Footer System

The library provides a professional, pre-styled footer by default (includes Date and Page Numbers).

| Option | Type | Description |
| :--- | :--- | :--- |
| `displayHeaderFooter` | `boolean` | Set to `false` to hide all headers/footers. Default: `true`. |
| `footerText` | `string` | Replaces the "Generated on..." text in the default footer. |
| `headerText` | `string` | Adds simple text to the top-right of every page. |
| `footerTemplate` | `HTML` | Overrides the entire default footer with your own HTML. |
| `headerTemplate` | `HTML` | Overrides the entire default header with your own HTML. |

**Example: Simple custom text with default styles**
```javascript
const options = {
  headerText: "Customer Copy",
  footerText: "Thank you for shopping at Evara!"
};

```
---
## 🤝 Contributing

Contributions are welcome! Please open an issue or submit a pull request on GitHub.

## 📝 License

Distributed under the MIT License. See `LICENSE` for more information.

---
