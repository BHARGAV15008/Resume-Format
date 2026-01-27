const puppeteer = require("puppeteer");

async function convertToPDF() {
  const browser = await puppeteer.launch({
    executablePath: "/usr/bin/brave", // Update if different
    headless: "new",
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });

  const page = await browser.newPage();

  // Set viewport to match A4 size at 96 DPI (794px x 1123px)
  await page.setViewport({ width: 794, height: 1123 });

  // Navigate to the HTML page
  await page.goto("http://localhost:8080", { waitUntil: "networkidle0" });

  // Generate PDF with A4 format and explicit margins
  await page.pdf({
    path: "resume.pdf",
    format: "A4",
    margin: {
      top: "5mm",
      bottom: "5mm",
      left: "4mm",
      right: "4mm",
    },
    printBackground: true, // Ensure background colors/gradients are included
    preferCSSPageSize: true, // Respect CSS-defined page size
  });

  await browser.close();
}

convertToPDF();
