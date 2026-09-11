// ESLint flat config - kept minimal for Next.js static export.
// `next build` skips lint via next.config.ts (eslint.ignoreDuringBuilds).
// Run `npx next lint` locally if you want full Next.js rules.
export default [
  {
    ignores: [".next/**", "out/**", "node_modules/**"],
  },
];
