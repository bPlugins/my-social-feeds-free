<?php
if (!defined('ABSPATH')) {
	exit;
}

// In its own file, not in my-social-feeds.php: with OPcache, PHP declares a class of that file before its first line runs, so a
// second copy of the plugin would stop the whole site although my-social-feeds.php returns early.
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
		if (plugin_basename(MSFBP_FILE) === $file) {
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
		register_block_type(MSFBP_DIR_PATH . 'build');

		// Easy Twitter Feeds, Feeds for TikTok and the older Feeds for Pinterest use the same block names: when one of them
		// is active, its block stays in use and this plugin does not register its own (see blockConflictNotice).
		$registry = WP_Block_Type_Registry::get_instance();
		foreach (self::BLOCKS as $dir => $name) {
			if ($registry->is_registered($name)) {
				$this->skipped[] = $name;
				continue;
			}
			$block = register_block_type(MSFBP_DIR_PATH . 'build/' . $dir);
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
