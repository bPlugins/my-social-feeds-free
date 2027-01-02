<?php

/**
 * Plugin Name: My Social Feeds – Social Media Feed Embedder
 * Description: Embed Instagram, TikTok, Pinterest and Twitter feeds with Gutenberg blocks.
 * Version: 1.0.15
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

define('MSFBP_VERSION', '1.0.15');
define('MSFBP_FILE', __FILE__);

// When Pro is activated while this plugin is loaded, Pro finds msfbp_fs() and calls set_basename() on it: this plugin then deactivates itself.
// Declared inside this if, not at the top level: PHP declares a top-level function before the file runs, so the
// function_exists() check above would then always find it and stop this plugin from loading.
if (!function_exists('msfbp_fs')) {
	class MSFBP_Pro_Handoff
	{
		public function set_basename()
		{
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

class MSFBP_Plugin
{
	// Child blocks: build folder => block name. The names are those of the separate plugins they came from.
	const BLOCKS = [
		'instagram'        => 'bpifb/my-social-feeds',
		'tiktok-player'    => 'ttp/tiktok-player',
		'b-pinterest-feed' => 'bpf/b-pinterest-feed',
		'twitter'          => 'etf/twitter-feed',
	];

	// Blocks another active plugin had already registered, so this plugin left them to it.
	private $skipped = [];

	function __construct()
	{
		$this->load_classes();
		add_action('init', [$this, 'registerScriptData'], 5);
		add_action('init', [$this, 'onInit'], 20);
		add_action('admin_notices', [$this, 'blockConflictNotice']);
		add_filter('plugin_action_links', [$this, 'plugin_action_links'], 10, 2);
	}

	//Class loaded
	public function load_classes()
	{
		require_once MSFBP_DIR_PATH . 'includes/InstagramAccessTokenSave.php';
		require_once MSFBP_DIR_PATH . 'includes/PinterestAccessTokenSave.php';
		require_once MSFBP_DIR_PATH . 'includes/menu/admin-menu.php';
		require_once MSFBP_DIR_PATH . 'includes/post/shortcode.php';
	}

	/**
	 * window.msfbpData for the block scripts. Blocks list the handles in block.json, so the data loads only with them:
	 * msfbp-view-data on pages that show a feed (what visitors need), msfbp-editor-data in the editor and the dashboard.
	 */
	public function registerScriptData()
	{
		$view = [
			'ajaxUrl' => admin_url('admin-ajax.php'),
			'nonces'  => [
				'video'     => wp_create_nonce('msfbp_tiktok_video'),
				'pinterest' => wp_create_nonce('msfbp_pinterest_feed'),
			],
		];
		wp_register_script('msfbp-view-data', false, [], MSFBP_VERSION, ['in_footer' => true]);
		wp_add_inline_script('msfbp-view-data', 'window.msfbpData = Object.assign( ' . wp_json_encode($view) . ', window.msfbpData || {} );');

		if (!is_admin()) {
			return;
		}

		$editor = [
			'ajaxUrl'    => admin_url('admin-ajax.php'),
			'adminUrl'   => admin_url(),
			// Admins open the dashboard's Pricing tab; other editors cannot, so they get the public page.
			'pricingUrl' => current_user_can('manage_options')
				? admin_url('edit.php?post_type=msfbp&page=my-social-feeds#/pricing')
				: 'https://bplugins.com/products/my-social-feeds/pricing/',
			'nonces'     => [
				'video'         => wp_create_nonce('msfbp_tiktok_video'),
				'pinterest'     => wp_create_nonce('msfbp_pinterest_feed'),
				'tiktok'        => wp_create_nonce('msfbp_tiktok_data'),
				'tiktokConnect' => wp_create_nonce('msfbp_tiktok_connect'),
				'authorization' => wp_create_nonce('msfbp_authorization'),
			],
		];
		wp_register_script('msfbp-editor-data', false, [], MSFBP_VERSION, ['in_footer' => false]);
		wp_add_inline_script('msfbp-editor-data', 'window.msfbpData = ' . wp_json_encode($editor) . ';');
	}

	public function plugin_action_links($links, $file)
	{
		if (plugin_basename(__FILE__) === $file) {
			$links['settings'] = sprintf(
				'<a href="%s" style="%s">%s</a>',
				esc_url(admin_url('edit.php?post_type=msfbp&page=my-social-feeds-settings#/authorization-settings')),
				esc_attr('color:#4527a4;font-weight:bold'),
				esc_html__('Settings', 'my-social-feeds')
			);
		}
		return $links;
	}

	function onInit()
	{
		register_block_type(__DIR__ . '/build');

		// Easy Twitter Feeds, Feeds for TikTok and the older Feeds for Pinterest use the same block names: when one of them
		// is active, its block stays in use and this plugin does not register its own (see blockConflictNotice).
		$registry = WP_Block_Type_Registry::get_instance();
		foreach (self::BLOCKS as $dir => $name) {
			if ($registry->is_registered($name)) {
				$this->skipped[] = $name;
				continue;
			}
			$block = register_block_type(__DIR__ . '/build/' . $dir);
			if ($block) {
				$this->orderViewScripts($block->view_script_handles);
			}
		}
	}

	// A feed needs the page data and the lightbox when it starts. WordPress prints a block's own view script in the head and
	// those two in the footer, so a speed plugin that defers or delays all scripts would run them too late. As dependencies
	// they always come first; the view script moves to the footer with them, so nothing new holds up the page.
	private function orderViewScripts($handles)
	{
		$needs = array_intersect($handles, ['msfbp-view-data', 'msfbp-peekbox']);
		foreach (array_diff($handles, $needs) as $handle) {
			$script = wp_scripts()->query($handle, 'registered');
			if ($needs && $script) {
				$script->deps = array_unique(array_merge($script->deps, $needs));
				wp_script_add_data($handle, 'group', 1);
			}
		}
	}

	// On the Plugins screen and this plugin's screens: which blocks another plugin provides, and how to switch.
	public function blockConflictNotice()
	{
		if (empty($this->skipped) || !current_user_can('activate_plugins')) {
			return;
		}

		$screen = get_current_screen();
		if (!$screen || !('plugins' === $screen->id || 'msfbp' === $screen->post_type)) {
			return;
		}

		printf(
			'<div class="notice notice-warning"><p>%s</p></div>',
			esc_html(sprintf(
				/* translators: %s: Block names, e.g. "etf/twitter-feed, ttp/tiktok-player". */
				__('My Social Feeds: another active plugin already provides these blocks: %s. Its blocks stay in use, so My Social Feeds does not load its own. To use the blocks of My Social Feeds, deactivate the older plugin (Easy Twitter Feeds, Feeds for TikTok or Feeds for Pinterest). Your saved blocks are not changed.', 'my-social-feeds'),
				implode(', ', $this->skipped)
			))
		);
	}
}
new MSFBP_Plugin();

