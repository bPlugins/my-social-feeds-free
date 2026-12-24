const defaultConfig = require('@wordpress/scripts/config/webpack.config');
const ESLintPlugin = require('eslint-webpack-plugin');
const TerserPlugin = require('terser-webpack-plugin');
const path = require('path');
const EditorCss = require('./bin/editor-css');

const SHARED = ['immer', '@dnd-kit/core', '@dnd-kit/sortable', '@dnd-kit/utilities', '@dnd-kit/modifiers', 'react-ace', 'ace-builds', 'select-pure'];

// bpl-tools' translatable strings get this plugin's text domain (see bin/babel-text-domain.js).
const rules = defaultConfig.module.rules.map(rule => {
	const use = Array.isArray(rule.use) ? rule.use : [];
	if (!use.some(u => String(u?.loader).includes('babel-loader'))) return rule;

	return {
		...rule,
		use: use.map(u => String(u?.loader).includes('babel-loader') ? { ...u, options: { ...u.options, plugins: [...(u.options?.plugins || []), require.resolve('./bin/babel-text-domain')] } } : u),
	};
});

const plugins = defaultConfig.plugins.filter(p => {
	if (Object.values(p).length === 2 && Object.values(p)?.[1]['filename'] && Object.values(p)?.[1]['filename'] === '[name]-rtl.css') {
		return false;
	}
	return true;
});

module.exports = {
	...defaultConfig,
	// The packages bpl-tools imports come from this plugin's node_modules, at the versions package-lock.json pins,
	// whatever bpl-tools' own node_modules holds: the build is the same on every machine.
	resolve: { ...defaultConfig.resolve, alias: { ...defaultConfig.resolve?.alias, ...Object.fromEntries(SHARED.map(pkg => [pkg, path.resolve(__dirname, 'node_modules', pkg)])) } },
	module: { ...defaultConfig.module, rules },
	entry: {
		...defaultConfig.entry(),
		'admin-dashboard': './src/admin/dashboard.js',
	},
	plugins: [
		...plugins,
		new ESLintPlugin(),
		new EditorCss(),
	],
	// wp-scripts' Terser settings (keep `translators:` comments and the names __, _x, _n, _nx for translation tools),
	// and license comments still go to *.LICENSE.txt.
	optimization: {
		minimizer: [
			new TerserPlugin({
				parallel: true,
				terserOptions: {
					output: { comments: /translators:/i },
					compress: { passes: 2 },
					mangle: { reserved: ['__', '_n', '_nx', '_x'] },
				},
				extractComments: true,
			}),
		],
	}
};