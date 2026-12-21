<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

if( !class_exists( 'bPinterestFeed' ) ){

    class bPinterestFeed {

        function __construct(){
            add_action( 'init', [$this, 'onInit'] );
            add_action( 'wp_ajax_bPinterestAjaxRequest', [$this, 'bpinterest_ajaxRequest'] );
            add_action( 'wp_ajax_nopriv_bPinterestAjaxRequest', [$this, 'bpinterest_ajaxRequest'] );
        }         

        public function bpinterest_ajaxRequest() {
            $nonce = isset( $_GET['nonce'] ) ? sanitize_text_field( wp_unslash( $_GET['nonce'] ) ) : '';
            if (!wp_verify_nonce($nonce, 'wp_rest')) {
                wp_send_json_error('Invalid request');
            }

            $userName  = isset( $_GET['userName'] ) ? sanitize_text_field( wp_unslash( $_GET['userName'] ) ) : '';
            $boardName = isset( $_GET['boardName'] ) ? sanitize_text_field( wp_unslash( $_GET['boardName'] ) ) : '';

            if ( '' === $userName || '' === $boardName ) {
                wp_send_json_error( 'Missing user name or board name' );
            }

            // rawurlencode each path segment so a crafted value cannot break out of the
            // intended Pinterest endpoint path (e.g. "../../" traversal / SSRF).
            $url = sprintf(
                'https://api.pinterest.com/v3/pidgets/boards/%s/%s/pins',
                rawurlencode( $userName ),
                rawurlencode( $boardName )
            );

            // Each board is fetched once an hour; a failed answer is kept for a few minutes so it is not asked again on every page view.
            $hash   = md5( strtolower( $userName . '/' . $boardName ) );
            $key    = 'msfbp_pinterest_' . $hash;
            $last   = 'msfbp_pinterest_last_' . $hash; // The last good answer, kept for a week.
            $cached = get_transient( $key );
            $editor = current_user_can( 'edit_posts' );

            // In the editor a failed board is asked again, so a fixed name shows at once.
            if ( is_array( $cached ) && ( ! empty( $cached['success'] ) || ! $editor ) ) {
                wp_send_json( $cached );
            }

            // Visitors may only have Pinterest asked about a board that a page of this site shows: render.php signs it.
            $sig = isset( $_GET['sig'] ) ? sanitize_text_field( wp_unslash( $_GET['sig'] ) ) : '';
            if ( ! $editor && ! hash_equals( self::boardSig( $userName, $boardName ), $sig ) ) {
                $good = get_transient( $last );
                is_array( $good ) ? wp_send_json( $good ) : wp_send_json_error( 403 );
            }

            $result = $this->get_pinterest_data( $url );

            if ( $result['success'] ) {
                set_transient( $last, $result, WEEK_IN_SECONDS );
            } else {
                // When Pinterest fails, the last good pins are shown instead of an error.
                $good   = get_transient( $last );
                $result = is_array( $good ) ? $good : $result;
            }
            set_transient( $key, $result, ! empty( $result['success'] ) ? HOUR_IN_SECONDS : 10 * MINUTE_IN_SECONDS );

            wp_send_json( $result );
        }

        // The signature render.php puts on the page for the block's board.
        public static function boardSig( $userName, $boardName ) {
            $board = strtolower( sanitize_text_field( (string) $userName ) . '/' . sanitize_text_field( (string) $boardName ) );
            return hash_hmac( 'sha256', $board, wp_salt( 'nonce' ) . '|msfbp-pinterest' );
        }

        // One request, no retries: a visitor's request must not hold the site for long.
        private function get_pinterest_data( $url ) {
            $response = wp_remote_get( $url, [ 'timeout' => 10 ] );

            if ( is_wp_error( $response ) ) {
                return [ 'success' => false, 'data' => $response->get_error_message() ];
            }

            $response_code = wp_remote_retrieve_response_code( $response );
            if ( 200 !== (int) $response_code ) {
                return [ 'success' => false, 'data' => $response_code ];
            }

            $data = json_decode( wp_remote_retrieve_body( $response ), true );
            if ( JSON_ERROR_NONE !== json_last_error() ) {
                return [ 'success' => false, 'data' => 'Error decoding JSON response.' ];
            }

            return [ 'success' => true, 'data' => $data ];
        }

        public function onInit()
        {
            wp_register_script('ttp-script', MSFBP_PUBLIC_URL . 'js/ttp_script.js', [], MSFBP_VERSION);

            wp_localize_script('ttp-script', 'bPinterestData', [
                'ajaxUrl' => admin_url('admin-ajax.php'),
                'nonce' => wp_create_nonce('wp_rest'),
            ]);
        }
    }
    new bPinterestFeed;

     
}