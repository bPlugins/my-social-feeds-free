// Webpack plugin for the blocks' editor CSS (index.css) and the dashboard CSS: bpl-tools and WordPress component rules this plugin
// never uses, or that would change every block in the editor, are left out, and the bpl-tools spacing classes (.mt10, .gap5…)
// apply only in this plugin's own sidebar panels and popovers.
const postcss = require('postcss');

// .bPlColorPalette is the Global Colors palette, shown only when a plugin enables bpl-tools' Global Colors; this one does not.
const UNUSED = /\.bPl(InspectorInfo|NowEditing|MediaArea|MediaPlaceholder|VideoModal|AutoTab|ColorPopover|ColorPalette)\b|svg\.bPlBlockIcon|\.edit-post-visual-editor \.editor-styles-wrapper|\[data-align=full\]|\.components-button\.has-icon \.dashicon\b|\.CalendarDay|\.DayPicker|\.css-[a-z0-9]+-/;
const DASHBOARD_UNUSED = /\.bPlVideoModal|\.pricingLicense/;
const SPACING = /^\.(mt|mb|ml|mr|gap)\d+$/;
// Classes a rule is kept for only when the CSS file's own script uses them (as a whole word): bpl-tools utilities and
// components this plugin may or may not use. .fcPlanPro is not listed: its name is built at run time (fcPlan + plan name).
const IF_USED = /^(flex\d|(mt|mb|ml|mr|gap)\d+|bPlToolbar|bPlItemsPopover|bPlBlockContentPopovers|bPlCustomPopover\w*|addItem|duplicateItem|itemAction|removeItem|helpTooltip|mini|bplItemTitle|bPlColorPalette\w*)$/;
const DASHBOARD_IF_USED = /^(bPlDashboardButtons|bPlDashboardContainer|bPlDashboardDemosGallery|pricingFeatureCheck|pricingMultiPlanFeatures|pricingLoadingSpinner|fcSpinner)$/;
const usedIn = (js, name) => new RegExp(`(^|[^\\w-])${name}(?![\\w-])`).test(js);
const SCOPE = ':is(.bPlPanelBody, .bPlDropdownPopover, .bPlItemsPopover, .bPlCustomPopoverWrapper, .bPlBlockContentPopovers)';

class EditorCss {
	apply(compiler) {
		const { Compilation, sources } = compiler.webpack;

		compiler.hooks.thisCompilation.tap('MsfbpEditorCss', compilation => {
			compilation.hooks.processAssets.tap({ name: 'MsfbpEditorCss', stage: Compilation.PROCESS_ASSETS_STAGE_OPTIMIZE_SIZE + 1 }, assets => {
				Object.keys(assets).filter(name => /(^|\/)index\.css$|^admin-dashboard\.css$/.test(name)).forEach(name => {
					const dashboard = 'admin-dashboard.css' === name;
					const unused = dashboard ? DASHBOARD_UNUSED : UNUSED;
					const ifUsed = dashboard ? DASHBOARD_IF_USED : IF_USED;
					const script = assets[name.replace(/\.css$/, '.js')];
					const js = script ? script.source().toString() : null;
					// A selector with a listed class the script never uses matches nothing.
					const deadClass = sel => null !== js && [...sel.matchAll(/\.([\w-]+)/g)].some(([, cls]) => ifUsed.test(cls) && !usedIn(js, cls));
					const root = postcss.parse(assets[name].source().toString());

					root.walkRules(rule => {
						if ('atrule' === rule.parent?.type && /keyframes/i.test(rule.parent.name)) return;

						const selectors = rule.selectors
							.map(sel => sel.trim())
							.filter(sel => !unused.test(sel) && !deadClass(sel))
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
					// Keyframes no remaining rule (or the script) animates with.
					const css = root.toString();
					root.walkAtRules(/keyframes$/i, atRule => {
						const used = new RegExp(`animation(-name)?\\s*:[^;}]*(^|[^\\w-])${atRule.params}(?![\\w-])`).test(css) || (null !== js && usedIn(js, atRule.params));
						if (!used) atRule.remove();
					});

					compilation.updateAsset(name, new sources.RawSource(root.toString()));
				});
			});
		});
	}
}

module.exports = EditorCss;
