module.exports = {
  rootDir: '..',
  testMatch: ['<rootDir>/e2e/**/*.test.js'],
  testEnvironment: 'node',
  preset: 'react-native',
  setupFilesAfterEnv: ['<rootDir>/e2e/init.js'],
  testTimeout: 120000,
  maxWorkers: 1,
  verbose: true,
};

