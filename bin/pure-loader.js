// Webpack loader for bpl-tools' utils/common.js: its shared SVG sanitizer is created when the module loads, which kept the
// class in every bundle although this plugin never uses it. Marked pure, the minifier drops it when nothing imports it.
module.exports = function pureLoader(source) {
	return source.replace('export const svgSanitizer = new SVGSanitizer();', 'export const svgSanitizer = /*#__PURE__*/ new SVGSanitizer();');
};
