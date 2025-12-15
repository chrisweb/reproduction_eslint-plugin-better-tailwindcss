import { defineConfig } from 'eslint/config';
import eslintPlugin from '@eslint/js';
import { configs as tseslintConfigs } from 'typescript-eslint';
import tailwindcssPlugin from 'eslint-plugin-better-tailwindcss';

// Global ignores configuration
const ignoresConfig = defineConfig([
    {
        name: 'project/ignores',
        ignores: [
            '.next/',
            'node_modules/',
            'public/',
            '.vscode/',
            'next-env.d.ts',
        ]
    },
]);

// ESLint recommended rules for JavaScript/TypeScript
const eslintConfig = defineConfig([
    {
        name: 'project/javascript-recommended',
        files: ['**/*.{js,mjs,ts,tsx}'],
        ...eslintPlugin.configs.recommended,
    },
]);

// TypeScript configuration with recommended rules
const typescriptConfig = defineConfig([
    {
        name: 'project/typescript-recommended',
        files: ['**/*.{ts,tsx,mjs}'],
        extends: [
            ...tseslintConfigs.recommended,
        ],
        languageOptions: {
            parserOptions: {
                projectService: true,
                tsconfigRootDir: import.meta.dirname,
                ecmaFeatures: {
                    jsx: true,
                },
            },
        },
    },
    {
        name: 'project/javascript-disable-type-check',
        files: ['**/*.{js,mjs,cjs}'],
        ...tseslintConfigs.disableTypeChecked,
    }
]);

// Tailwind CSS configuration
const tailwindcssConfig = defineConfig(
    {
        name: 'custom/tailwindcss/recommended',
        files: ['**/*.ts?(x)'],
        plugins: {
            'better-tailwindcss': tailwindcssPlugin,
        },
        rules: {
            // all rules (recommended = stylistic + correctness)
            ...tailwindcssPlugin.configs.recommended.rules,
            // single customizations
            // https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/main/docs/rules/enforce-consistent-line-wrapping.md
            'better-tailwindcss/enforce-consistent-line-wrapping': ['warn', {
                printWidth: 80,                    // Maximum line length (0 = disabled)
                classesPerLine: 0,                 // Maximum classes per line (0 = disabled)
                group: 'never',                    // Group separation: 'emptyLine' | 'never' | 'newLine'
                preferSingleLine: true,            // Keep variants on single line until limits exceeded
                indent: 4,                         // Indentation: number of spaces or 'tab'
                lineBreakStyle: 'unix',            // Line breaks: 'windows' (\r\n) | 'unix' (\n)
            }],
        },
        settings: {
            'better-tailwindcss': {
                // tailwindcss (4) css based
                entryPoint: 'app/globals.css',
                // for tailwindcss (3) with a config
                //"tailwindConfig": "tailwind.config.js"
                // https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/main/docs/rules/no-unregistered-classes.md
                detectComponentClasses: true, // Enable custom class detection
            }
        },
    },
);

// Export the complete configuration
export default defineConfig([
    ...ignoresConfig,
    ...eslintConfig,
    ...typescriptConfig,
    ...tailwindcssConfig,
]);
