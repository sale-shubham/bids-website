import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';

// eslint-config-next 16 ships native flat configs (the FlatCompat shim for
// "next/core-web-vitals" + "next/typescript" is gone). `npm run lint` calls the
// eslint binary directly (`next lint` is removed in Next 16), so build output
// has to be excluded here instead of relying on Next's own defaults.
export default defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores(['node_modules/**', '.next/**', '.next-*/**', 'out/**', 'build/**', 'next-env.d.ts']),
]);
