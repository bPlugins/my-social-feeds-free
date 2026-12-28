// Webpack plugin: each *.asset.php the build writes (the scripts' dependencies and version) starts with the ABSPATH check,
// so opening one directly does nothing. The files still return the same array to WordPress.
const GUARD = "<?php if ( ! defined( 'ABSPATH' ) ) { exit; } ";

class AssetGuard {
	apply(compiler) {
		const { Compilation, sources } = compiler.webpack;
		compiler.hooks.thisCompilation.tap('MsfbpAssetGuard', compilation => {
			compilation.hooks.processAssets.tap({ name: 'MsfbpAssetGuard', stage: Compilation.PROCESS_ASSETS_STAGE_ANALYSE + 1 }, assets => {
				Object.keys(assets).filter(name => /\.asset\.php$/.test(name)).forEach(name => {
					const php = assets[name].source().toString();
					if (php.startsWith('<?php ') && !php.startsWith(GUARD)) {
						compilation.updateAsset(name, new sources.RawSource(GUARD + php.slice('<?php '.length)));
					}
				});
			});
		});
	}
}

module.exports = AssetGuard;
