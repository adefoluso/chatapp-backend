import js from "@eslint/js";
import tseslint from "typescript-eslint";

export default [
  // Equivalent to "eslint:recommended"
  js.configs.recommended,

  // Equivalent to "plugin:@typescript-eslint/recommended"
  ...tseslint.configs.recommended,

  {
    files: ["**/*.ts"],
    languageOptions: {
      ecmaVersion: 2020,
      sourceType: "module",
    },
    rules: {
      // Your custom rules (ported 1:1)
      semi: ["error", "always"],
      "space-before-function-paren": "off",
      camelcase: "off",
      "no-return-assign": "off",
      quotes: ["error", "single"],

      "@typescript-eslint/no-non-null-assertion": "off",
      "@typescript-eslint/no-namespace": "off",
      "@typescript-eslint/explicit-module-boundary-types": "off",
    },
  },
];
