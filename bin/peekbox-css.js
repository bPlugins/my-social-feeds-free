// Webpack plugin: writes build/peekbox.css from public/vendor/peekbox/peekbox.css (the readable library source, left as it is).
// Its rules for the .peekbox root apply only to Peekbox's own <dialog>, so an element in post content with the class
// "peekbox" is not turned into a full-page layer, and its keyframes get this plugin's prefix.
const fs = require('fs');
const path = require('path');
const postcss = require('postcss');

const SOURCE = path.resolve(__dirname, '../public/vendor/peekbox/peekbox.css');
const KEYFRAMES = ['peekbox-spin', 'peekbox-progress'];

const scope = css => {
	const root = postcss.parse(css);
	root.walkRules(rule => {
		if ('atrule' === rule.parent?.type && /keyframes/i.test(rule.parent.name)) return;
		rule.selectors = rule.selectors.map(sel => sel.replace(/(^|[\s>+~(])\.peekbox(?![\w-])/g, '$1dialog.peekbox'));
	});
	root.walkAtRules(/keyframes$/i, atRule => {
		if (KEYFRAMES.includes(atRule.params)) atRule.params = `msfbp-${atRule.params}`;
	});
	root.walkDecls(/^animation(-name)?$/, decl => {
		KEYFRAMES.forEach(name => {
			decl.value = decl.value.replace(new RegExp(`(^|[\\s,])${name}(?![\\w-])`, 'g'), `$1msfbp-${name}`);
		});
	});
	return root.toString();
};

class PeekboxCss {
	apply(compiler) {
		const { Compilation, sources } = compiler.webpack;
		compiler.hooks.thisCompilation.tap('MsfbpPeekboxCss', compilation => {
			compilation.hooks.processAssets.tap({ name: 'MsfbpPeekboxCss', stage: Compilation.PROCESS_ASSETS_STAGE_ADDITIONAL }, () => {
				compilation.fileDependencies.add(SOURCE);
				compilation.emitAsset('peekbox.css', new sources.RawSource(scope(fs.readFileSync(SOURCE, 'utf8'))));
			});
		});
	}
}

module.exports = PeekboxCss;
module.exports.scope = scope;
