// Webpack loader for bpl-tools' two icon modules (utils/icons.js, Admin/utils/icons.js): the crown, "upgrade" padlock and
// lock icons are replaced in this plugin's build by neutral ones, so the free plugin shows no lock or crown. bpl-tools is not changed.
const NEUTRAL = {
	// A sparkle instead of a crown.
	crownIcon: "<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth={1.8} strokeLinecap='round' strokeLinejoin='round'><path d='M12 3v4M12 17v4M3 12h4M17 12h4M6.3 6.3l2.5 2.5M15.2 15.2l2.5 2.5M6.3 17.7l2.5-2.5M15.2 8.8l2.5-2.5' /></svg>",
	// An arrow instead of a padlock.
	upgradeProIcon: "<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth={2} strokeLinecap='round' strokeLinejoin='round'><path d='M12 19V5M5 12l7-7 7 7' /></svg>",
	// A shield with a check (the Pricing page's "Secure checkout" row) instead of a padlock.
	lockIcon: "<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth={2} strokeLinecap='round' strokeLinejoin='round'><path d='M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z' /><path d='M9 12l2 2 4-4' /></svg>",
};

module.exports = function iconLoader(source) {
	return source.replace(/export const (crownIcon|upgradeProIcon|lockIcon) = <svg[\s\S]*?<\/svg>;?/g, (match, name) => `export const ${name} = ${NEUTRAL[name]};`);
};
