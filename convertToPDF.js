const puppeteer = require("puppeteer");

async function convertToPDF() {
  const browser = await puppeteer.launch({
    executablePath: "/usr/bin/brave", // ✅ Update this if different
    headless: "new",
    args: ["--no-sandbox", "--disable-setuid-sandbox"], // 🛡️ Just in case
  });

  const page = await browser.newPage();

  await page.setViewport({ width: 1200, height: 800 });

  await page.goto("http://localhost:8080", { waitUntil: "networkidle0" });

  await page.pdf({ path: "resume.pdf", format: "A4" });

  await browser.close();
}

convertToPDF();
