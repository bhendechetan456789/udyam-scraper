const puppeteer = require("puppeteer");
const fs = require("fs");

async function getUdyamFormData() {
  const browser = await puppeteer.launch({ headless: false });
  const page = await browser.newPage();

  await page.goto("https://udyamregistration.gov.in/UdyamRegistration.aspx", {
    waitUntil: "networkidle2",
  });

  const step1 = await page.evaluate(() => {
    let data = [];
    document.querySelectorAll("input, select").forEach((item) => {
      if (item.type === "hidden") return; // hidden skip

      let labelText = "";
      if (item.labels && item.labels.length > 0) {
        labelText = item.labels[0].innerText.trim();
      } else {
        let prev = item.previousElementSibling;
        if (prev && prev.innerText) labelText = prev.innerText.trim();
      }

      let fieldType = item.tagName.toLowerCase() === "select" ? "dropdown" : item.type;
      let fieldName = item.name || "";
      let validationRule = item.getAttribute("pattern") || "";

      if (labelText || fieldName) {
        data.push({
          label: labelText,
          type: fieldType,
          name: fieldName,
          validation: validationRule,
        });
      }
    });
    return data;
  });

  await page.goto("https://udyamregistration.gov.in/UdyamValidation_PAN.aspx", {
    waitUntil: "networkidle2",
  });

  await page.waitForSelector("input, select");

  const step2 = await page.evaluate(() => {
    let data = [];
    document.querySelectorAll("input, select").forEach((item) => {
      if (item.type === "hidden") return;

      let labelText = "";
      if (item.labels && item.labels.length > 0) {
        labelText = item.labels[0].innerText.trim();
      } else {
        let prev = item.previousElementSibling;
        if (prev && prev.innerText) labelText = prev.innerText.trim();
      }

      let fieldType = item.tagName.toLowerCase() === "select" ? "dropdown" : item.type;
      let fieldName = item.name || "";
      let validationRule = item.getAttribute("pattern") || "";

      if (labelText || fieldName) {
        data.push({
          label: labelText,
          type: fieldType,
          name: fieldName,
          validation: validationRule,
        });
      }
    });
    return data;
  });

  fs.writeFileSync("udyam_form.json", JSON.stringify({ step1, step2 }, null, 2));

  await browser.close();
}

getUdyamFormData();

