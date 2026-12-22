<?php
if ( ! defined( 'WP_UNINSTALL_PLUGIN' ) ) {
	exit;
}

// Data left by versions before 1.0.10 (opt-in options, Freemius Lite entries, BFCM notice meta). Feeds, tokens and accounts are kept.
require_once __DIR__ . '/includes/LegacyData.php';
msfbp_remove_legacy_data();
