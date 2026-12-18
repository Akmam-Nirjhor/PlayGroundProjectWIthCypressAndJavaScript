const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl : "https://playground.bondaracademy.com/pages/iot-dashboard",
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
  viewportHeight: 720,
  viewportWidth : 1280,
  
});
