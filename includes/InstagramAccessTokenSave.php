<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// Instagram access tokens saved on the dashboard's Accounts page (option msfbp_instagram_access_tokens). Admins only.
class MSFBP_Instagram_Tokens {

	const OPTION = 'msfbp_instagram_access_tokens';

	public function __construct() {
		add_action( 'wp_ajax_msfbp-get-instagram-access-token', [ $this, 'get_tokens' ] );
		add_action( 'wp_ajax_msfbp-set-instagram-access-token', [ $this, 'save_token' ] );
		add_action( 'wp_ajax_msfbp-delete-instagram-access-token', [ $this, 'delete_token' ] );
	}

	private function check_capability() {
		if ( ! current_user_can( 'manage_options' ) ) {
			wp_send_json_error( 'Unauthorized', 403 );
		}
	}

	private static function tokens() {
		$tokens = get_option( self::OPTION, [] );
		return is_array( $tokens ) ? array_values( $tokens ) : [];
	}

	public function get_tokens() {
		check_ajax_referer( 'msfbp_authorization', 'nonce' );
		$this->check_capability();
		wp_send_json_success( self::tokens() );
	}

	// The token comes in the POST body, so it is not written to the server's access log.
	public function save_token() {
		check_ajax_referer( 'msfbp_authorization', 'nonce' );
		$this->check_capability();

		$label = isset( $_POST['label'] ) ? sanitize_text_field( wp_unslash( $_POST['label'] ) ) : '';
		$value = isset( $_POST['value'] ) ? sanitize_text_field( wp_unslash( $_POST['value'] ) ) : '';

		if ( '' === $value ) {
			wp_send_json_error( 'Token missing', 400 );
		}

		$tokens = self::tokens();
		if ( ! in_array( $value, array_column( $tokens, 'value' ), true ) ) {
			$tokens[] = [
				'label' => $label,
				'value' => $value,
			];
			update_option( self::OPTION, $tokens );
		}

		wp_send_json_success( [
			'message' => 'Token saved successfully',
			'tokens'  => $tokens,
			'success' => true,
		] );
	}

	public function delete_token() {
		check_ajax_referer( 'msfbp_authorization', 'nonce' );
		$this->check_capability();

		$index  = isset( $_POST['index'] ) ? absint( wp_unslash( $_POST['index'] ) ) : -1;
		$tokens = self::tokens();
		// Only an existing entry: a missing index used to remove the last one.
		if ( $index < 0 || $index >= count( $tokens ) ) {
			wp_send_json_error( 'Unknown entry', 400 );
		}

		array_splice( $tokens, $index, 1 );
		update_option( self::OPTION, $tokens );

		wp_send_json_success( [
			'message' => 'Deleted successfully',
			'tokens'  => $tokens,
			'success' => true,
		] );
	}
}
new MSFBP_Instagram_Tokens();
