// eslint.config.js (flat config)

import js from '@eslint/js';
import tsParser from '@typescript-eslint/parser';
import tsPlugin from '@typescript-eslint/eslint-plugin';
import reactPlugin from 'eslint-plugin-react';
import reactHooksPlugin from 'eslint-plugin-react-hooks';
import jsxA11yPlugin from 'eslint-plugin-jsx-a11y';
import prettierPlugin from 'eslint-plugin-prettier';
import jestDomPlugin from 'eslint-plugin-jest-dom';
import vitestPlugin from '@vitest/eslint-plugin';
import checkFile from 'eslint-plugin-check-file';
import globals from 'globals';
import betterTailwind from 'eslint-plugin-better-tailwindcss';

// ---------------------------------------------------------------------------
// IGNORE PATTERNS
// ---------------------------------------------------------------------------

export default [
	{
		ignores: [
			'node_modules',
			'build',
			'dist',
			'public/mockServiceWorker.js',
			'generators/*',
			'.react-router',
		],
	},

	// -----------------------------------------------------------------------
	// BASE JS CONFIG
	// -----------------------------------------------------------------------

	{
		...js.configs.recommended,
		languageOptions: {
			globals: {
				...globals.node,
				...globals.browser,
			},
			ecmaVersion: 'latest',
			sourceType: 'module',
		},
	},

	// -----------------------------------------------------------------------
	// TYPESCRIPT + REACT CONFIG
	// -----------------------------------------------------------------------

	{
		files: ['**/*.ts', '**/*.tsx'],

		languageOptions: {
			parser: tsParser,
			parserOptions: {
				projectService: true,
			},
			globals: {
				...globals.browser,
				...globals.node,

				// Cloudflare Worker types (for the planned React Router migration)
				Env: 'readonly',
				ExecutionContext: 'readonly',
				ExportedHandler: 'readonly',
			},
		},

		plugins: {
			'@typescript-eslint': tsPlugin,
			react: reactPlugin,
			'react-hooks': reactHooksPlugin,
			'jsx-a11y': jsxA11yPlugin,
			prettier: prettierPlugin,
			'jest-dom': jestDomPlugin,
			'@vitest': vitestPlugin,
			'check-file': checkFile,
			'better-tailwindcss': betterTailwind,
		},

		settings: {
			react: { version: 'detect' },

			// Tailwind entry point
			'better-tailwindcss': {
				entryPoint: './src/index.css',
				mode: 'v4',
			},
		},

		rules: {
			// ---------------------------------------------------------------
			// TS Rules
			// ---------------------------------------------------------------
			'@typescript-eslint/no-unused-vars': [
				'warn',
				{
					varsIgnorePattern: '^_',
					argsIgnorePattern: '^_',
				},
			],
			'@typescript-eslint/no-empty-function': 'off',
			'@typescript-eslint/no-explicit-any': 'off',
			'@typescript-eslint/explicit-function-return-type': 'off',
			'@typescript-eslint/explicit-module-boundary-types': 'off',

			// ---------------------------------------------------------------
			// React Rules
			// ---------------------------------------------------------------
			'react/react-in-jsx-scope': 'off',
			'react/prop-types': 'off',

			// Hooks rules
			...reactHooksPlugin.configs.recommended.rules,

			// A11y
			'jsx-a11y/anchor-is-valid': 'off',

			// ---------------------------------------------------------------
			// Vitest & Jest DOM
			// ---------------------------------------------------------------
			...jestDomPlugin.configs.recommended.rules,
			...vitestPlugin.configs['legacy-recommended'].rules,

			// ---------------------------------------------------------------
			// Prettier Integration
			// ---------------------------------------------------------------
			// endOfLine 'auto': ignore line endings here (see .prettierrc.json).
			'prettier/prettier': [
				'warn',
				{ endOfLine: 'auto' },
				{ usePrettierrc: true },
			],

			// ---------------------------------------------------------------
			// Naming conventions
			// ---------------------------------------------------------------
			'check-file/filename-naming-convention': [
				'error',
				{
					'src/**/*.{ts,tsx}': 'KEBAB_CASE',
				},
				{ ignoreMiddleExtensions: true },
			],

			'check-file/folder-naming-convention': [
				'error',
				{
					'src/**/': 'KEBAB_CASE',
				},
			],

			// ---------------------------------------------------------------
			// Tailwind
			// ---------------------------------------------------------------
			'better-tailwindcss/enforce-consistent-line-wrapping': 'off',

			// ---------------------------------------------------------------
			// Misc fixes
			// ---------------------------------------------------------------
			'linebreak-style': 'off',

			// TypeScript checks undefined names itself (and knows global types).
			'no-undef': 'off',

			'no-unused-vars': [
				'warn',
				{
					varsIgnorePattern: '^_',
					argsIgnorePattern: '^_',
				},
			],
		},
	},
];
