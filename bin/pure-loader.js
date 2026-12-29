// Webpack loader for bpl-tools' utils/common.js. Its shared SVG sanitizer is created when the module loads, which kept the
// class in every bundle although only the dashboard uses it: marked pure, the minifier drops it where nothing imports it.
// Its sanitizeFile() method, which fetches a file and which this plugin never calls, is left out of the build.
module.exports = function pureLoader(source) {
	return source
		.replace('export const svgSanitizer = new SVGSanitizer();', 'export const svgSanitizer = /*#__PURE__*/ new SVGSanitizer();')
		.replace(/[ \t]*\/\/ Sanitize from a File object \/ URL\r?\n[ \t]*async sanitizeFile\(file\) \{[\s\S]*?\r?\n\t\}\r?\n/, '');
};
