// Babel plugin: bpl-tools writes __(), _x(), _n() and _nx() without a text domain; in this build they get this plugin's.
const DOMAIN = 'my-social-feeds';
const DOMAIN_ARG = { __: 1, _x: 2, _n: 3, _nx: 4 };

module.exports = ({ types: t }) => ({
	name: 'msfbp-text-domain',
	visitor: {
		CallExpression(path, state) {
			if (!/[\\/]bpl-tools[\\/]/.test(state.filename || '')) return;

			const { callee, arguments: args } = path.node;
			if (!t.isIdentifier(callee) || undefined === DOMAIN_ARG[callee.name]) return;

			// Only the functions imported from @wordpress/i18n.
			const binding = path.scope.getBinding(callee.name);
			const source = binding?.path?.parentPath?.node?.source?.value;
			if ('module' !== binding?.kind || '@wordpress/i18n' !== source) return;

			if (args.length === DOMAIN_ARG[callee.name]) args.push(t.stringLiteral(DOMAIN));
		},
	},
});
