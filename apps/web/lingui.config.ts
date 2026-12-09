export default defineConfig({
  sourceLocale: 'en',
  locales: ['ar', 'de', 'en', 'es', 'fr', 'it', 'ru', 'uk', 'vi', 'zh'],
  format: formatter({ lineNumbers: false }),
  catalogs: [
    {
      path: '<rootDir>/src/locales/{locale}/messages',
      include: ['src'],
      exclude: ['**/*.test.tsx', '**/routeTree.gen.ts'],
    },
  ],
});
