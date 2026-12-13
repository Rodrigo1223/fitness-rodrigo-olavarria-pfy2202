module.exports = {
  testEnvironment: 'jsdom',
  setupFiles: ['<rootDir>/jest.globals.cjs'],
  setupFilesAfterEnv: ['<rootDir>/src/setupTests.js'],
  transform: {
    '^.+\\.[jt]sx?$': 'babel-jest',
  },
  transformIgnorePatterns: [
    '/node_modules/(?!(msw|@mswjs|until-async|rettime|strict-event-emitter|outvariant)/)',
  ],
  moduleNameMapper: {
    '^msw/node$': '<rootDir>/src/mocks/jestMswNode.js',
    '^msw$': '<rootDir>/src/mocks/jestMsw.js',
    '\\.(css|less|scss|sass)$': 'identity-obj-proxy',
  },
  collectCoverageFrom: [
    'src/**/*.{js,jsx}',
    '!src/main.jsx',
    '!src/setupTests.js',
    '!src/mocks/browser.js',
    '!src/mocks/server.js',
    '!src/mocks/jestMsw.js',
    '!src/mocks/jestMswNode.js',
  ],
  coverageThreshold: {
    global: {
      statements: 90,
      branches: 90,
      functions: 90,
      lines: 90,
    },
  },
};