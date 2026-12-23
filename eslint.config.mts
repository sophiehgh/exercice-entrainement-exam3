import globals from "globals";
// npm install -D typescript-eslint jiti
import tseslint from "typescript-eslint";
import { defineConfig } from "eslint/config";
import prettier from "eslint-config-prettier";

export default defineConfig([
    {
        files: ["**/*.{js,mjs,cjs,ts,mts,cts}"],
        ignores: [
            "dist/**",
            "node_modules/**",
            "eslint.config.mts",
            "coverage/**",
        ],
        languageOptions: {
            globals: globals.browser,
            parser: tseslint.parser,
        },
        plugins: {
            "@typescript-eslint": tseslint.plugin,
        },
        rules: {
            "no-var": "error",
            "prefer-const": "warn",
            "no-console": "off",
            "no-debugger": "error",
            eqeqeq: ["warn", "always"],
            curly: "warn",
            "no-mixed-spaces-and-tabs": "error",
            "no-trailing-spaces": "warn",
            semi: ["warn", "always"],
            quotes: ["warn", "double", { avoidEscape: true }],

            "@typescript-eslint/no-explicit-any": "warn",
            "@typescript-eslint/no-unused-vars": [
                "warn",
                { argsIgnorePattern: "^_" },
            ],
        },
        extends: [prettier],
    },
]);