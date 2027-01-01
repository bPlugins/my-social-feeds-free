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
			wp_send_json_error( __( 'Unauthorized', 'my-social-feeds' ), 403 );
		}
	}

	// A token as Instagram issues it: letters, digits and a few separators.
	const PATTERN = '/^[A-Za-z0-9._\-|:]{20,1024}$/';

	// The id a block saves instead of the token. Kept with the token, so it never changes.
	private static function make_id( $value ) {
		return substr( wp_hash( $value . '|msfbp-instagram-token' ), 0, 16 );
	}

	// The saved tokens, each with its id. Entries saved before 1.0.11 get theirs here, once.
	public static function tokens() {
		$tokens  = get_option( self::OPTION, [] );
		$tokens  = is_array( $tokens ) ? array_values( $tokens ) : [];
		$changed = false;
		foreach ( $tokens as $i => $item ) {
			if ( is_array( $item ) && isset( $item['value'] ) && is_string( $item['value'] ) && empty( $item['id'] ) ) {
				$tokens[ $i ]['id'] = self::make_id( $item['value'] );
				$changed            = true;
			}
		}
		if ( $changed ) {
			update_option( self::OPTION, $tokens );
		}
		return $tokens;
	}

	// What the dashboard and the editor get: the id, the label and a shortened token, never the token.
	private static function public_tokens( $tokens ) {
		return array_values( array_map( function ( $item ) {
			$value = is_array( $item ) && isset( $item['value'] ) ? (string) $item['value'] : '';
			$short = strlen( $value ) > 20 ? substr( $value, 0, 6 ) . '…' . substr( $value, -4 ) : '…';
			return [
				'id'    => is_array( $item ) ? (string) ( $item['id'] ?? '' ) : '',
				'label' => is_array( $item ) ? (string) ( $item['label'] ?? '' ) : '',
				'short' => $short,
			];
		}, $tokens ) );
	}

	public function get_tokens() {
		check_ajax_referer( 'msfbp_authorization', 'nonce' );
		$this->check_capability();
		wp_send_json_success( self::public_tokens( self::tokens() ) );
	}

	// The token comes in the POST body, so it is not written to the server's access log.
	public function save_token() {
		check_ajax_referer( 'msfbp_authorization', 'nonce' );
		$this->check_capability();

		$label = isset( $_POST['label'] ) ? sanitize_text_field( wp_unslash( $_POST['label'] ) ) : '';
		$value = isset( $_POST['value'] ) && is_string( $_POST['value'] ) ? trim( sanitize_text_field( wp_unslash( $_POST['value'] ) ) ) : '';

		if ( '' === $value ) {
			wp_send_json_error( __( 'Token missing', 'my-social-feeds' ), 400 );
		}
		if ( ! preg_match( self::PATTERN, $value ) ) {
			wp_send_json_error( __( 'This does not look like an Instagram access token.', 'my-social-feeds' ), 400 );
		}

		$tokens = self::tokens();
		if ( ! in_array( $value, array_column( $tokens, 'value' ), true ) ) {
			$tokens[] = [
				'id'    => self::make_id( $value ),
				'label' => $label,
				'value' => $value,
			];
			update_option( self::OPTION, $tokens );
		}

		wp_send_json_success( [
			'message' => __( 'Token saved successfully', 'my-social-feeds' ),
			'tokens'  => self::public_tokens( $tokens ),
			'success' => true,
		] );
	}

	public function delete_token() {
		check_ajax_referer( 'msfbp_authorization', 'nonce' );
		$this->check_capability();

		$index  = isset( $_POST['index'] ) && is_string( $_POST['index'] ) ? sanitize_text_field( wp_unslash( $_POST['index'] ) ) : '';
		$index  = ctype_digit( $index ) ? (int) $index : -1;
		$tokens = self::tokens();
		// Only an existing entry: a missing index used to remove the last one.
		if ( $index < 0 || $index >= count( $tokens ) ) {
			wp_send_json_error( __( 'Unknown entry', 'my-social-feeds' ), 400 );
		}

		array_splice( $tokens, $index, 1 );
		update_option( self::OPTION, $tokens );

		wp_send_json_success( [
			'message' => __( 'Deleted successfully', 'my-social-feeds' ),
			'tokens'  => self::public_tokens( $tokens ),
			'success' => true,
		] );
	}
}
new MSFBP_Instagram_Tokens();
