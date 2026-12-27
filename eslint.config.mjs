import { FlatCompat } from "@eslint/eslintrc";

const compat = new FlatCompat({ baseDirectory: import.meta.dirname });

const config = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    ignores: [
      ".next/**",
      "node_modules/**",
      "out/**",
      "public/**",
      "public/downloads/**",
      "next-env.d.ts",
      "internal/cockpit/next-env.d.ts",
      "internal/cockpit/out/**",
      "internal/cockpit/.next/**",
    ],
  },
];

export default config;
