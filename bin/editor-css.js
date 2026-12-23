// Webpack plugin for the blocks' editor CSS (index.css): bpl-tools rules this plugin never uses, or that would change every
// block in the editor, are left out, and the bpl-tools spacing classes (.mt10, .gap5…) apply only in the block sidebar and popovers.
const postcss = require('postcss');

const UNUSED = /\.bPl(InspectorInfo|NowEditing|MediaArea|VideoModal)\b|svg\.bPlBlockIcon|\.edit-post-visual-editor \.editor-styles-wrapper|\[data-align=full\]/;
const SPACING = /^\.(mt|mb|ml|mr|gap)\d+$/;
const SCOPES = ['.block-editor-block-inspector', '.components-popover'];

class EditorCss {
	apply(compiler) {
		const { Compilation, sources } = compiler.webpack;

		compiler.hooks.thisCompilation.tap('MsfbpEditorCss', compilation => {
			compilation.hooks.processAssets.tap({ name: 'MsfbpEditorCss', stage: Compilation.PROCESS_ASSETS_STAGE_OPTIMIZE_SIZE + 1 }, assets => {
				Object.keys(assets).filter(name => /(^|\/)index\.css$/.test(name)).forEach(name => {
					const root = postcss.parse(assets[name].source().toString());

					root.walkRules(rule => {
						if ('atrule' === rule.parent?.type && /keyframes/i.test(rule.parent.name)) return;

						const selectors = rule.selectors
							.map(sel => sel.trim())
							.filter(sel => !UNUSED.test(sel))
							.flatMap(sel => SPACING.test(sel) ? SCOPES.map(scope => `${scope} ${sel}`) : [sel]);

						if (selectors.length) {
							rule.selectors = selectors;
						} else {
							rule.remove();
						}
					});
					root.walkAtRules(atRule => {
						if (atRule.nodes && !atRule.nodes.length) atRule.remove();
					});

					compilation.updateAsset(name, new sources.RawSource(root.toString()));
				});
			});
		});
	}
}

module.exports = EditorCss;
