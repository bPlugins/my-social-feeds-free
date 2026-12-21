<?php

/**
 * Plugin Name: My Social Feeds – Social Feeds Embedder Plugin for WP
 * Description: Embed social feeds
 * Version: 1.0.9
 * Author: bPlugins
 * Author URI: https://bplugins.com
 * License: GPLv3
 * License URI: https://www.gnu.org/licenses/gpl-3.0.txt
 * Text Domain: my-social-feeds
 */

// ABS PATH
if (!defined('ABSPATH')) {
	exit;
}

register_activation_hook(__FILE__, function () {

	if (function_exists('msfbp_fs') && is_plugin_active('my-social-feeds/my-social-feeds.php')) {
		deactivate_plugins('my-social-feeds/my-social-feeds.php');
	}

	if (is_plugin_active('b-tiktok-feed/index.php')) {
		deactivate_plugins('b-tiktok-feed/index.php');
	}

	if (is_plugin_active('b-pinterest-feed/b-pinterest-feed.php')) {
		deactivate_plugins('b-pinterest-feed/b-pinterest-feed.php');
	}

	if (is_plugin_active('easy-twitter-feeds/easy-twitter-feeds.php')) {
		deactivate_plugins('easy-twitter-feeds/easy-twitter-feeds.php');
	}
});

if (function_exists('msfbp_fs')) {
	msfbp_fs()->set_basename(false, __FILE__);
} else {

	define('MSFBP_VERSION', isset($_SERVER['HTTP_HOST']) && 'localhost' === $_SERVER['HTTP_HOST'] ? time() : '1.0.9');

	define('MSFBP_DIR_URL', plugin_dir_url(__FILE__));
	define('MSFBP_DIR_PATH', plugin_dir_path(__FILE__));
	define('MSFBP_PUBLIC_URL', MSFBP_DIR_URL . 'public/');
	define('MSFBP_ADMIN_URL', MSFBP_DIR_URL . 'admin/');
	define('MSFBP_IS_PRO', file_exists(dirname(__FILE__) . '/vendor/freemius/start.php'));

	if (!function_exists('msfbp_fs')) {
		// Create a helper function for easy SDK access.
		function msfbp_fs()
		{
			global $msfbp_fs;
			if (!isset($msfbp_fs)) {
				// Include Freemius SDK.
				require_once dirname(__FILE__) . '/vendor/freemius-lite/start.php';

				$msfbpConfig = array(
					'id'                  => '16150',
					'slug'                => 'my-social-feeds',
					'type'                => 'plugin',
					'public_key'          => 'pk_5a1e06dcd48a4bcb7184e0d809e08',
					'is_premium'          => false,
					'menu' 				=>  array(
						'slug'           => 'edit.php?post_type=msfbp',
						'first-path'     => 'edit.php?post_type=msfbp&page=my-social-feeds#/pricing',
						'support'        => false,
					) 
				);
				$msfbp_fs = fs_lite_dynamic_init($msfbpConfig);
			}
			return $msfbp_fs;
		}

		// // Init Freemius.
		msfbp_fs();
		// Signal that SDK was initiated.
		do_action('msfbp_fs_loaded');
	}

	require_once MSFBP_DIR_PATH . 'includes/TiktokAPI.php';
	require_once MSFBP_DIR_PATH . 'includes/Instagram.php';
	require_once MSFBP_DIR_PATH . 'includes/Pinterest.php';
	// Shortcodes of Easy Twitter Feeds and Feeds for Pinterest, which activating this plugin turns off.
	require_once MSFBP_DIR_PATH . 'includes/legacy/TwitterShortcodes.php';
	require_once MSFBP_DIR_PATH . 'includes/legacy/PinterestShortcode.php';

	if (!class_exists('MSFBPPlugin')) {
		class MSFBPPlugin
		{
			function __construct()
			{
				$this->load_classes();
				add_action('init', [$this, 'onInit']);
				 
				add_action('wp_enqueue_scripts', [$this, 'enqueue_frontend_assets']);
				add_action('admin_enqueue_scripts', [$this, 'enqueue_admin_assets']);
				add_action('enqueue_block_assets', [$this, 'enqueue_common_block_assets']);
				add_action('admin_footer', [$this, 'load_tiktok_script'], 10);
				add_action('wp_footer', [$this, 'load_tiktok_script'], 10);
				add_filter('plugin_action_links', [$this, 'plugin_action_links'], 10, 2);
			}

			//Class loaded
			public function load_classes()
			{

				require_once MSFBP_DIR_PATH . 'includes/InstagramAccessTokenSave.php';
				require_once MSFBP_DIR_PATH . 'includes/PinterestAccessTokenSave.php';
				require_once MSFBP_DIR_PATH . 'includes/TwitterUserNameIdSave.php';
				require_once MSFBP_DIR_PATH . 'includes/Deal.php';
				require_once MSFBP_DIR_PATH . 'includes/menu/admin-menu.php';
				require_once MSFBP_DIR_PATH . 'includes/post/shortcode.php';
				require_once MSFBP_DIR_PATH . 'includes/BFCMNotice.php';
				new AccessToken\MSFBP_INSTAGRAM_ACCESS_TOKEN_SAVE();
				new NameCredentials\MSFBP_PINTEREST_FEED_CREDENTIAL();
				new NameCredentials\MSFBP_TWITTER_CREDENTIAL();
			}

			public function load_tiktok_script()
			{
				// Third-party embed loaded straight from TikTok; no version query should be appended.
				wp_enqueue_script(
					'ttp-tiktok-embed',
					'https://www.tiktok.com/embed.js',
					[],
					null, // phpcs:ignore WordPress.WP.EnqueuedResourceParameters.MissingVersion -- external script, versionless by design.
					[ 'in_footer' => true, 'strategy' => 'async' ]
				);
			}

			public function enqueue_admin_assets()
			{
				wp_enqueue_script('ttp-admin-script', MSFBP_PUBLIC_URL . 'js/ttp_script.js', [], MSFBP_VERSION, true);

				wp_localize_script('ttp-admin-script', 'ttpAdminData', [
					'ajaxUrl' => admin_url('admin-ajax.php'),
					'nonce'   => wp_create_nonce('ttp_fetch_data_nonce'), // অ্যাকাউন্ট দেখার জন্য
					'dataGet' => wp_create_nonce('ttp_data_get_nonce'),  // অ্যাকাউন্ট কানেক্ট করার জন্য
				]);

				wp_localize_script('ttp-admin-script', 'msfAuthorization', [
					'ajaxUrl' => admin_url('admin-ajax.php'),
					'nonce' => wp_create_nonce('msf_authorization_nonce')
				]);

				wp_localize_script('ttp-admin-script', 'accountInformation', [
					'ajaxUrl' => admin_url('admin-ajax.php'),
					'nonce'   => wp_create_nonce('ttp_public_video_nonce'), // শুধুমাত্র ভিডিও লোড করার পাবলিক ননস
				]);
			}

			public function enqueue_frontend_assets()
			{
				wp_enqueue_script('ttp-frontend-script', MSFBP_PUBLIC_URL . 'js/ttp_script.js', [], MSFBP_VERSION, true);

				wp_localize_script('ttp-frontend-script', 'accountInformation', [
					'ajaxUrl' => admin_url('admin-ajax.php'),
					'nonce'   => wp_create_nonce('ttp_public_video_nonce'), // শুধুমাত্র ভিডিও লোড করার পাবলিক ননস
				]);
			}

			public function enqueue_common_block_assets()
			{
				wp_register_style('justified', MSFBP_PUBLIC_URL . 'css/justifiedGallery.min.css', [], MSFBP_VERSION);
				wp_register_script('justified', MSFBP_PUBLIC_URL . 'js/justifiedGallery.min.js', ['jquery'], MSFBP_VERSION, true);

				wp_localize_script('ttp-tiktok-player-editor-script', 'ttpPatters', [
					'patternsImagePath' => MSFBP_PUBLIC_URL . 'images/patterns/',
				]);
			}

			public function plugin_action_links($links, $file)
			{

				if (plugin_basename(__FILE__) === $file) {

					$settings_url = admin_url(
						'edit.php?post_type=msfbp&page=my-social-feeds-settings#/authorization-settings'
					);

					$links['settings'] = sprintf(
						'<a href="%s" target="_blank" style="%s">%s</a>',
						esc_url($settings_url),
						'color:#4527a4;font-weight:bold',
						__('Settings', 'my-social-feeds')
					);

					if ( MSFBP_Deal::isActive() ) {
						$links['bfcm-deal'] = sprintf(
							'<a href="%s" style="%s">%s</a>',
							esc_url( MSFBP_Deal::url() ),
							esc_attr( 'color: #dc2626; font-weight: 700;' ),
							esc_html( sprintf(
								/* translators: %s: The discount, e.g. "45%" or "up to 60%". */
								__( 'Get Pro Now and Save %s in this BFCM!', 'my-social-feeds' ),
								MSFBP_Deal::offText()
							) )
						);
					}
				}
				return $links;
			}

			function onInit()
			{
				register_block_type(__DIR__ . '/build');
				register_block_type(__DIR__ . '/build/instagram');
				register_block_type(__DIR__ . '/build/tiktok-player');
				register_block_type(__DIR__ . '/build/b-pinterest-feed');
				register_block_type(__DIR__ . '/build/twitter');
			}
		}
		new MSFBPPlugin();
	}
}
