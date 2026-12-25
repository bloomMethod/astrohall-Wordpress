module.exports = {
  testEnvironment: "jsdom",

  testMatch: [
    "**/tests/**/*.test.js",
  ],

  collectCoverageFrom: [
    "assets/js/dictionary.js",
  ],

  coverageDirectory: "coverage",

  coverageReporters: [
    "text",
    "html",
  ],

  clearMocks: true,
  restoreMocks: true,
};