const { defineConfig } = require("cypress");
const pre = require("@badeball/cypress-cucumber-preprocessor");
const bundler = require("@bahmutov/cypress-esbuild-preprocessor");
const { createEsbuildPlugin } = require("@badeball/cypress-cucumber-preprocessor/esbuild");

module.exports = defineConfig({
  // ukuran dan folder hasil screenshot
  viewportWidth: 1366,
  viewportHeight: 768,
  screenshotsFolder: "cypress/screenshots",
  // aktifkan auto-screenshot saat gagal (default-nya memang true, tapi kita pastikan)
  screenshotOnRunFailure: true,
  // (opsional) bersihkan screenshot/video sebelum run berikutnya
  trashAssetsBeforeRuns: true,

  e2e: {
    specPattern: "cypress/e2e/**/*.feature",
    baseUrl: "https://www.saucedemo.com",
    supportFile: "cypress/support/e2e.js",
    async setupNodeEvents(on, config) {
      await pre.addCucumberPreprocessorPlugin(on, config);
      on("file:preprocessor", bundler({ plugins: [createEsbuildPlugin(config)] }));
      return config;
    },
  },
});
