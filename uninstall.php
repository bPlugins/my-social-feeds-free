<?php
if ( ! defined( 'WP_UNINSTALL_PLUGIN' ) ) {
	exit;
}

// Another copy of My Social Feeds is active: it still uses this data, and it has already declared the function below.
if ( defined( 'MSFBP_VERSION' ) ) {
	return;
}

// Data left by versions before 1.0.10 (opt-in options, Freemius Lite entries, BFCM notice meta). Feeds, tokens and accounts are kept.
require_once __DIR__ . '/includes/LegacyData.php';
msfbp_remove_legacy_data();
