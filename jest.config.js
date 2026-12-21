const jestJupyterLab = require('@jupyterlab/testutils/lib/jest-config');

// @jupyterlab/testutils already transforms the JupyterLab ES-module packages.
// To transform more, pass their names:
// jestJupyterLab(__dirname, { esModules: ['d3-array'] })
const baseConfig = jestJupyterLab(__dirname);

module.exports = {
  ...baseConfig,
  automock: false,
  collectCoverageFrom: [
    'src/**/*.{ts,tsx}',
    '!src/**/*.d.ts',
    '!src/**/.ipynb_checkpoints/*'
  ],
  coverageReporters: ['lcov', 'text'],
  testRegex: 'src/.*/.*.spec.ts[x]?$'
};
