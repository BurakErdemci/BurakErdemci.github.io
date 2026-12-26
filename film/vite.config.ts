import { defineConfig } from 'vite'

/** Two pages that share pictures and fonts but no code: the film and the plain view. */
export default defineConfig({
  cacheDir: 'shots/.vite',
  build: { rolldownOptions: { input: { film: 'index.html', english: 'en/index.html', sade: 'sade/index.html', quick: 'en/sade/index.html' } } },
})
