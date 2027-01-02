<?php

/**
 * Plugin Name: My Social Feeds – Social Media Feed Embedder
 * Description: Embed Instagram, TikTok, Pinterest and Twitter feeds with Gutenberg blocks.
 * Version: 1.0.16
 * Requires at least: 6.5
 * Requires PHP: 7.4
 * Author: bPlugins
 * Author URI: https://bplugins.com
 * License: GPLv3 or later
 * License URI: https://www.gnu.org/licenses/gpl-3.0.html
 * Text Domain: my-social-feeds
 */

// ABS PATH
if (!defined('ABSPATH')) {
	exit;
}

// My Social Feeds Pro is active (it defines msfbp_fs): it brings all of this itself.
if (function_exists('msfbp_fs')) {
	return;
}

define('MSFBP_VERSION', '1.0.16');
define('MSFBP_FILE', __FILE__);

// When Pro is activated while this plugin is loaded, Pro finds msfbp_fs() and calls set_basename() on it: this plugin then deactivates itself.
// Declared inside this if, not at the top level: PHP declares a top-level function before the file runs, so the
// function_exists() check above would then always find it and stop this plugin from loading.
if (!function_exists('msfbp_fs')) {
	class MSFBP_Pro_Handoff
	{
		// Pro calls it with true. Version 1.0.8 and older of this free plugin, left active in another folder, call it with
		// false: this newer copy then stays on and does the work.
		public function set_basename($is_premium = true)
		{
			if (!$is_premium) {
				return;
			}
			if (!function_exists('deactivate_plugins')) {
				require_once ABSPATH . 'wp-admin/includes/plugin.php';
			}
			deactivate_plugins(plugin_basename(MSFBP_FILE));
		}
	}

	// The Pro plugin looks for this exact name.
	function msfbp_fs()
	{
		static $msfbp_handoff = null;
		if (null === $msfbp_handoff) {
			$msfbp_handoff = new MSFBP_Pro_Handoff();
		}
		return $msfbp_handoff;
	}
}

define('MSFBP_DIR_URL', plugin_dir_url(__FILE__));
define('MSFBP_DIR_PATH', plugin_dir_path(__FILE__));
define('MSFBP_PUBLIC_URL', MSFBP_DIR_URL . 'public/');

require_once MSFBP_DIR_PATH . 'includes/functions.php';
require_once MSFBP_DIR_PATH . 'includes/LegacyData.php';
require_once MSFBP_DIR_PATH . 'includes/TiktokAPI.php';
require_once MSFBP_DIR_PATH . 'includes/Instagram.php';
require_once MSFBP_DIR_PATH . 'includes/Pinterest.php';
// Shortcodes of Easy Twitter Feeds and Feeds for Pinterest, for sites where those plugins are no longer active.
require_once MSFBP_DIR_PATH . 'includes/legacy/TwitterShortcodes.php';
require_once MSFBP_DIR_PATH . 'includes/legacy/PinterestShortcode.php';
require_once MSFBP_DIR_PATH . 'includes/Plugin.php';

new MSFBP_Plugin();

