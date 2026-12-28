// Webpack loader for bpl-tools' Admin/utils/icons.js: the padlock (lockIcon) on the Pricing page's "Secure checkout" row is
// replaced in this plugin's build by a shield with a check, so the free plugin shows no lock. bpl-tools is not changed.
const NEUTRAL = {
	lockIcon: "<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth={2} strokeLinecap='round' strokeLinejoin='round'><path d='M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z' /><path d='M9 12l2 2 4-4' /></svg>",
};

module.exports = function iconLoader(source) {
	return source.replace(/export const (lockIcon) = <svg[\s\S]*?<\/svg>;?/g, (match, name) => `export const ${name} = ${NEUTRAL[name]};`);
};
