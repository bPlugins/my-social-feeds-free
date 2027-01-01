<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class MSFBP_Pinterest {

    function __construct(){
        add_action( 'wp_ajax_msfbp_pinterest_feed', [$this, 'bpinterest_ajaxRequest'] );
        add_action( 'wp_ajax_nopriv_msfbp_pinterest_feed', [$this, 'bpinterest_ajaxRequest'] );
    }         

    public function bpinterest_ajaxRequest() {
        // Visitors need no nonce, a cached page would keep an old one: the board's signature is checked below. The editor sends one.
        // phpcs:disable WordPress.Security.NonceVerification.Recommended
        $nonce = isset( $_GET['nonce'] ) ? sanitize_text_field( wp_unslash( $_GET['nonce'] ) ) : '';

        $userName  = isset( $_GET['userName'] ) ? sanitize_text_field( wp_unslash( $_GET['userName'] ) ) : '';
        $boardName = isset( $_GET['boardName'] ) ? sanitize_text_field( wp_unslash( $_GET['boardName'] ) ) : '';

        // "." and ".." would lead to another address of Pinterest.
        if ( '' === trim( $userName, '.' ) || '' === trim( $boardName, '.' ) ) {
            wp_send_json_error( __( 'Missing user name or board name', 'my-social-feeds' ) );
        }

        // rawurlencode each path segment so a crafted value cannot break out of the
        // intended Pinterest endpoint path (e.g. "../../" traversal / SSRF).
        $url = sprintf(
            'https://api.pinterest.com/v3/pidgets/boards/%s/%s/pins',
            rawurlencode( $userName ),
            rawurlencode( $boardName )
        );

        // Each board is fetched once an hour; a failed answer is kept for a few minutes so it is not asked again on every page view.
        // The 2 marks caches that hold only cleaned fields (1.0.11); entries of older versions expire within a week.
        $hash   = md5( strtolower( $userName . '/' . $boardName ) );
        $key    = 'msfbp_pinterest2_' . $hash;
        $last   = 'msfbp_pinterest_last2_' . $hash; // The last good answer, kept for a week.
        $cached = get_transient( $key );
        $editor = current_user_can( 'edit_posts' ) && wp_verify_nonce( $nonce, 'msfbp_pinterest_feed' );

        // In the editor a failed board is asked again, so a fixed name shows at once.
        if ( is_array( $cached ) && ( ! empty( $cached['success'] ) || ! $editor ) ) {
            wp_send_json( $cached );
        }

        // Visitors may only have Pinterest asked about a board that a page of this site shows: render.php signs it.
        $sig    = isset( $_GET['sig'] ) ? sanitize_text_field( wp_unslash( $_GET['sig'] ) ) : '';
        // phpcs:enable WordPress.Security.NonceVerification.Recommended
        $signed = hash_equals( self::boardSig( $userName, $boardName ), $sig );
        if ( ! $editor && ! $signed ) {
            $good = get_transient( $last );
            is_array( $good ) ? wp_send_json( $good ) : wp_send_json_error( 403 );
        }

        $result = $this->get_pinterest_data( $url );

        // Only a signed board is cached; an editor preview of any other board is fetched but leaves nothing behind.
        if ( $result['success'] ) {
            if ( $signed ) {
                set_transient( $last, $result, WEEK_IN_SECONDS );
            }
        } else {
            // When Pinterest fails, the last good pins are shown instead of an error.
            $good   = get_transient( $last );
            $result = is_array( $good ) ? $good : $result;
        }
        if ( $signed ) {
            set_transient( $key, $result, ! empty( $result['success'] ) ? HOUR_IN_SECONDS : 10 * MINUTE_IN_SECONDS );
        }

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
            return [ 'success' => false, 'data' => __( 'Pinterest could not be reached.', 'my-social-feeds' ) ];
        }

        $response_code = wp_remote_retrieve_response_code( $response );
        if ( 200 !== (int) $response_code ) {
            return [ 'success' => false, 'data' => $response_code ];
        }

        $data = json_decode( wp_remote_retrieve_body( $response ), true );
        if ( JSON_ERROR_NONE !== json_last_error() ) {
            return [ 'success' => false, 'data' => __( 'Error decoding JSON response.', 'my-social-feeds' ) ];
        }

        return [ 'success' => true, 'data' => self::clean_board( $data ) ];
    }

    // Only what the feed shows, each cleaned: pin images from Pinterest's image host and the profile fields.
    private static function clean_board( $data ) {
        $board = is_array( $data ) && isset( $data['data'] ) && is_array( $data['data'] ) ? $data['data'] : [];

        $pins = [];
        foreach ( isset( $board['pins'] ) && is_array( $board['pins'] ) ? $board['pins'] : [] as $pin ) {
            $url = is_array( $pin ) && isset( $pin['images']['564x']['url'] ) ? esc_url_raw( (string) $pin['images']['564x']['url'], [ 'https' ] ) : '';
            if ( '' !== $url && 'i.pinimg.com' === wp_parse_url( $url, PHP_URL_HOST ) ) {
                $pins[] = [ 'images' => [ '564x' => [ 'url' => $url ] ] ];
            }
        }

        $user    = isset( $board['user'] ) && is_array( $board['user'] ) ? $board['user'] : [];
        $profile = esc_url_raw( (string) ( $user['profile_url'] ?? '' ), [ 'https' ] );
        $image   = esc_url_raw( (string) ( $user['image_small_url'] ?? '' ), [ 'https' ] );

        return [
            'status' => is_array( $data ) && isset( $data['status'] ) && is_string( $data['status'] ) ? sanitize_key( $data['status'] ) : 'success',
            'data'   => [
                'pins' => $pins,
                'user' => [
                    'full_name'       => msfbp_clean_remote_text( $user['full_name'] ?? '', 200 ),
                    'about'           => msfbp_clean_remote_text( $user['about'] ?? '', 2200 ),
                    'profile_url'     => preg_match( '#^https://([a-z]+\.)?pinterest\.[a-z.]+/#i', $profile ) ? $profile : '',
                    'image_small_url' => 'i.pinimg.com' === wp_parse_url( $image, PHP_URL_HOST ) ? $image : '',
                    'follower_count'  => absint( $user['follower_count'] ?? 0 ),
                    'pin_count'       => absint( $user['pin_count'] ?? 0 ),
                ],
            ],
        ];
    }
}
new MSFBP_Pinterest();
