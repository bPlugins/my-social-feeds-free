// Webpack plugin for the blocks' editor CSS (index.css) and the dashboard CSS: bpl-tools and WordPress component rules this plugin
// never uses, or that would change every block in the editor, are left out, and the bpl-tools spacing classes (.mt10, .gap5…)
// apply only in this plugin's own sidebar panels and popovers.
const postcss = require('postcss');

const UNUSED = /\.bPl(InspectorInfo|NowEditing|MediaArea|MediaPlaceholder|VideoModal|AutoTab|ColorPopover)\b|svg\.bPlBlockIcon|\.edit-post-visual-editor \.editor-styles-wrapper|\[data-align=full\]|\.components-button\.has-icon \.dashicon\b|\.CalendarDay|\.DayPicker|\.css-[a-z0-9]+-/;
const DASHBOARD_UNUSED = /\.bPlVideoModal|\.pricingLicense/;
const SPACING = /^\.(mt|mb|ml|mr|gap)\d+$/;
const SCOPE = ':is(.bPlPanelBody, .bPlDropdownPopover, .bPlItemsPopover, .bPlCustomPopoverWrapper, .bPlBlockContentPopovers)';

class EditorCss {
	apply(compiler) {
		const { Compilation, sources } = compiler.webpack;

		compiler.hooks.thisCompilation.tap('MsfbpEditorCss', compilation => {
			compilation.hooks.processAssets.tap({ name: 'MsfbpEditorCss', stage: Compilation.PROCESS_ASSETS_STAGE_OPTIMIZE_SIZE + 1 }, assets => {
				Object.keys(assets).filter(name => /(^|\/)index\.css$|^admin-dashboard\.css$/.test(name)).forEach(name => {
					const dashboard = 'admin-dashboard.css' === name;
					const unused = dashboard ? DASHBOARD_UNUSED : UNUSED;
					const root = postcss.parse(assets[name].source().toString());

					root.walkRules(rule => {
						if ('atrule' === rule.parent?.type && /keyframes/i.test(rule.parent.name)) return;

						const selectors = rule.selectors
							.map(sel => sel.trim())
							.filter(sel => !unused.test(sel))
							.map(sel => !dashboard && SPACING.test(sel) ? `${SCOPE} ${sel}` : sel);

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
