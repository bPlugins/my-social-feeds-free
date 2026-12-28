<?php
if (!defined('ABSPATH')) { exit; }

class MSFBP_Admin_Menu {

	private $parent_slug = 'edit.php?post_type=msfbp';

	public function __construct() {
		add_action('admin_menu', [$this, 'adminMenu']);
		add_action('admin_enqueue_scripts', [$this, 'adminEnqueueScripts']);

		// Active menu highlight fix
		add_filter('parent_file', [$this, 'fixActiveParentMenu']);
		add_filter('submenu_file', [$this, 'fixActiveSubmenuMenu']);
	}

	// The page this plugin's dashboard is on, or '' on any other screen.
	private function currentPage() {
		$page = isset($_GET['page']) ? sanitize_key(wp_unslash($_GET['page'])) : ''; // phpcs:ignore WordPress.Security.NonceVerification.Recommended -- only picks the screen.
		return in_array($page, ['my-social-feeds', 'my-social-feeds-settings'], true) ? $page : '';
	}

	public function adminEnqueueScripts($hook) {
		if (!$this->currentPage()) {
			return;
		}

		$asset = require MSFBP_DIR_PATH . 'build/admin-dashboard.asset.php';

		wp_enqueue_style('msfbp-admin-dashboard', MSFBP_DIR_URL . 'build/admin-dashboard.css', [], $asset['version']);
		// The dashboard's settings pages use the same data as the blocks (ajax URL, nonces, admin URL).
		wp_enqueue_script('msfbp-admin-dashboard', MSFBP_DIR_URL . 'build/admin-dashboard.js', array_merge($asset['dependencies'], ['msfbp-editor-data']), $asset['version'], true);
		wp_set_script_translations('msfbp-admin-dashboard', 'my-social-feeds', MSFBP_DIR_PATH . 'languages');
	}

	public function adminMenu() {

		// Settings
		add_submenu_page(
			$this->parent_slug,
			__('Settings', 'my-social-feeds'),
			__('Settings', 'my-social-feeds'),
			'manage_options',
			'my-social-feeds-settings',
			[$this, 'renderReactRoot'],
			9999999
		);

		// Help & Demos
		add_submenu_page(
			$this->parent_slug,
			__('Help & Demos', 'my-social-feeds'),
			__('Help & Demos', 'my-social-feeds'),
			'manage_options',
			'my-social-feeds',
			[$this, 'renderReactRoot'],
			999
		);
	}

	public function fixActiveParentMenu($parent_file) {
		if ($this->currentPage()) {
			return $this->parent_slug; // edit.php?post_type=msfbp
		}
		return $parent_file;
	}

	public function fixActiveSubmenuMenu($submenu_file) {
		$page = $this->currentPage();
		return $page ? $page : $submenu_file;
	}

	public function renderReactRoot() { ?>
		<div
			id="msfbpDashboard"
			data-info="<?php echo esc_attr(wp_json_encode([
				'version'   => MSFBP_VERSION,
				'adminUrl'  => admin_url(),
				'logo'      => MSFBP_PUBLIC_URL . 'images/icon.png',
				'thumbnail' => MSFBP_PUBLIC_URL . 'images/thumbnail.png',
			], JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT)); ?>"
		></div>
	<?php }
}
new MSFBP_Admin_Menu();

