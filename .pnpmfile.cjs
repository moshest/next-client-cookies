/**
 * typescript-eslint 8.x does not support TypeScript >= 7 — since 8.76 it
 * warns about this by default rather than throwing:
 *
 *   typescript-eslint/dist/index.js: "typescript-eslint does not support TS 7.0."
 *
 * It needs the TypeScript compiler JavaScript API, which the `typescript@7`
 * package no longer ships. Microsoft publishes that API for TS 7 users as
 * `@typescript/typescript6` (the shim recommended in the TypeScript 7.0
 * announcement). This hook gives ONLY the typescript-eslint packages that
 * shim, in place of their `typescript` peer; the project's own direct
 * `typescript` dependency stays on the 7.x line for `tsc`.
 */
const TS6 = 'npm:@typescript/typescript6@6.0.2';

const PACKAGES = new Set([
  'typescript-eslint',
  '@typescript-eslint/eslint-plugin',
  '@typescript-eslint/parser',
  '@typescript-eslint/project-service',
  '@typescript-eslint/tsconfig-utils',
  '@typescript-eslint/type-utils',
  '@typescript-eslint/typescript-estree',
  '@typescript-eslint/utils',
]);

function readPackage(pkg) {
  if (!PACKAGES.has(pkg.name)) return pkg;

  if (pkg.peerDependencies) delete pkg.peerDependencies.typescript;
  if (pkg.peerDependenciesMeta) delete pkg.peerDependenciesMeta.typescript;
  pkg.dependencies = { ...pkg.dependencies, typescript: TS6 };

  return pkg;
}

module.exports = { hooks: { readPackage } };
