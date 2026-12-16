import { coverageConfigDefaults, defineConfig } from 'vitest/config'

// CI job summary per test kind: one vitest run per project, the default title is the same for both
const project = process.argv[process.argv.indexOf('--project') + 1] ?? ''
const title = project.charAt(0).toUpperCase() + project.slice(1) + ' tests'
const reporters = process.env.GITHUB_ACTIONS === 'true' ? ['default', ['github-actions', { jobSummary: { title } }]] : undefined

export default defineConfig({
  test: {
    reporters,
    testTimeout: process.env.CI ? undefined : 0, // 0 locally, default on CI
    coverage: {
      exclude: [
        'src/index.ts',
        ...coverageConfigDefaults.exclude
      ],
      reporter: ['text'], // other: 'html', 'clover', 'json'
      // measured on integration tests (npm run test-integration): unit tests cover only a part of the code
      thresholds: {
        lines: 90,
        branches: 80,
      }
    },
    projects: [
      {
        extends: true,
        test: {
          name: 'unit',
          include: ['test/unit/**/*.test.ts'],
        }
      },
      {
        extends: true,
        test: {
          name: 'integration',
          include: ['test/integration/**/*.test.ts'],
        }
      }
    ]
  }
})
