import { defineConfig } from 'vite-plus';

export default defineConfig({
	staged: {
		'*': 'vp check --fix',
	},
	pack: {
		entry: {
			index: 'src/index.ts',
			all: 'src/holidays/all.ts',
		},
		dts: true,
		format: ['esm'],
		target: 'es2022', // sync with tsconfig.lib.json's lib
		platform: 'neutral',
		exports: true,
		publint: true,
		attw: { profile: 'esm-only' },
		globImport: true,
	},
	lint: {
		options: {
			typeAware: true,
			typeCheck: true,
		},
	},
	fmt: {
		printWidth: 100,
		quoteProps: 'consistent',
		singleQuote: true,
		sortImports: { newlinesBetween: false },
		sortPackageJson: true,
		trailingComma: 'all',
		useTabs: true,
	},
});
