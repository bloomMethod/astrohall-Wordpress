
module.exports = {
  testEnvironment: "jsdom",

  transform: {
    "^.+\\.js$": "babel-jest",
  },

  testMatch: [
    "**/tests/**/*.test.js",
  ],

  collectCoverageFrom: [
    "assets/js/**/*.js",
    "!assets/js/main.js",
  ],

  coverageDirectory: "coverage",
};
