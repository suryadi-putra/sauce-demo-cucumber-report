const report = require("multiple-cucumber-html-reporter");
const path = require("path");
const fs = require("fs");

const jsonDir = path.join(__dirname, "..", "cypress", "reports", "cucumber-json");
const htmlDir = path.join(__dirname, "..", "cypress", "reports", "cucumber-html");

if (!fs.existsSync(htmlDir)) fs.mkdirSync(htmlDir, { recursive: true });

report.generate({
  jsonDir,
  reportPath: htmlDir,
  reportName: "BDD • Cucumber Report",
  pageTitle: "Cucumber Report",
  displayDuration: true,
  openReportInBrowser: false,
  metadata: {
    browser: { name: "chrome", version: "latest" },
    platform: { name: "windows", version: "10/11" },
    device: "Local machine"
  }
});
console.log(`✅ Report: ${path.join(htmlDir, "index.html")}`);
