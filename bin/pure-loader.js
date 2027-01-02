// Webpack loader for bpl-tools' utils/common.js. Its shared SVG sanitizer is created when the module loads, which kept the
// class in every bundle although only the dashboard uses it: marked pure, the minifier drops it where nothing imports it.
// Its sanitizeFile() method, which fetches a file and which this plugin never calls, is left out of the build.
// This plugin loads no Google Fonts and has no setting for them: the switch of utils/googleFonts.js is a fixed false, so the
// minifier drops the code for the fonts' address, and the editor's note no longer sends people to an administrator.
// getTypoCSS() in utils/getCSS.js builds the address before it checks that switch, so its link is left empty here.
module.exports = function pureLoader(source) {
	return source
		.replace('export const isGoogleFontsOn = () => state.enabled;', 'export const isGoogleFontsOn = () => false;')
		.replace("__('Ask an administrator to turn on Google Fonts.')", "''")
		.replace(/const link = isEmptyFamily \? '' : `https:\/\/fonts\.googleapis\.com\/[^`]*`;/, "const link = '';")
		.replace('export const svgSanitizer = new SVGSanitizer();', 'export const svgSanitizer = /*#__PURE__*/ new SVGSanitizer();')
		.replace(/[ \t]*\/\/ Sanitize from a File object \/ URL\r?\n[ \t]*async sanitizeFile\(file\) \{[\s\S]*?\r?\n\t\}\r?\n/, '');
};
