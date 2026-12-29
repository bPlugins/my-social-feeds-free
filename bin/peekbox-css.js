// Webpack plugin: writes build/peekbox.css from public/vendor/peekbox/peekbox.css (the readable library source, left as it is).
// Every rule applies only inside Peekbox's own <dialog>, so an element in post content with a class such as "peekbox" or
// "peekbox-item" is not turned into a full-page layer. :where() keeps each rule's specificity as it was. The rules of the
// library's inline slider, which this plugin does not use, are left out, and the keyframes get this plugin's prefix.
const fs = require('fs');
const path = require('path');
const postcss = require('postcss');

const SOURCE = path.resolve(__dirname, '../public/vendor/peekbox/peekbox.css');
const KEYFRAMES = ['peekbox-spin', 'peekbox-progress'];

const scope = css => {
	const root = postcss.parse(css);
	root.walkRules(rule => {
		if ('atrule' === rule.parent?.type && /keyframes/i.test(rule.parent.name)) return;
		const selectors = rule.selectors
			.filter(sel => !/\.peekbox-slider/.test(sel))
			.map(sel => sel.replace(/(^|[\s>+~(])\.peekbox(?![\w-])/g, '$1dialog.peekbox'))
			.map(sel => {
				// A :where() list (the library's reset): each entry is scoped on its own.
				const list = sel.match(/^:where\((.*)\)$/);
				if (list) return `:where(${list[1].split(/\s*,\s*/).map(item => /dialog\.peekbox/.test(item) ? item : `dialog.peekbox ${item}`).join(', ')})`;
				// Already inside the dialog, or the class Peekbox puts on <html> while it is open.
				if (/dialog\.peekbox|^html\./.test(sel)) return sel;
				// Theme and transition classes sit on the dialog itself.
				if (/^\.peekbox--/.test(sel)) return `:where(dialog)${sel}`;
				return `:where(dialog.peekbox) ${sel}`;
			});
		if (selectors.length) {
			rule.selectors = selectors;
		} else {
			rule.remove();
		}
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
