<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// Pinterest user and board names saved by earlier versions (option msfbp_pinterest_feeds_credentials), listed in the Pinterest block. Admins only.
class MSFBP_Pinterest_Names {

	public function __construct() {
		add_action( 'wp_ajax_msfbp-get-pinterest-credentials', [ $this, 'get_names' ] );
	}

	public function get_names() {
		check_ajax_referer( 'msfbp_authorization', 'nonce' );
		if ( ! current_user_can( 'manage_options' ) ) {
			wp_send_json_error( __( 'Unauthorized', 'my-social-feeds' ), 403 );
		}

		$names = get_option( 'msfbp_pinterest_feeds_credentials', [] );
		wp_send_json_success( is_array( $names ) ? array_values( $names ) : [] );
	}
}
new MSFBP_Pinterest_Names();
