module.exports = {
  testEnvironment: "node",
  setupFilesAfterEnv: ["<rootDir>/tests/setup.js"],
  testMatch: [
    "<rootDir>/tests/**/*.test.(js|jsx|ts|tsx)",
    "<rootDir>/**/__tests__/**/*.(js|jsx|ts|tsx)",
  ],
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/$1",
  },
};
