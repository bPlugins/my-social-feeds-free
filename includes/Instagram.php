<?php
// ABS PATH
if ( !defined( 'ABSPATH' ) ) { exit; }

// Instagram Feed
class MSFBP_Instagram{
	private $graphFBUrl = 'https://graph.facebook.com';
	private $graphIGUrl = 'https://graph.instagram.com';

	private $businessUserFields = 'biography,id,ig_id,followers_count,follows_count,name,profile_picture_url,username,website';
	private $personalUserFields = 'account_type,id,media_count,username';

	private $businessMediaFields = 'caption,comments_count,id,ig_id,is_comment_enabled,is_shared_to_feed,like_count,media_product_type,media_type,media_url,permalink,shortcode,thumbnail_url,timestamp,username,children{id,ig_id,media_type,media_url,permalink,shortcode,thumbnail_url,timestamp}';
	private $personalMediaFields = 'caption,id,is_shared_to_feed,media_type,media_url,permalink,thumbnail_url,timestamp,username,children{id,media_type,media_url,permalink,thumbnail_url,timestamp}';

	private function getUserURL( $accessToken, $user_id, $connectType ){
		return 'business' === $connectType ?
		"$this->graphFBUrl/$user_id?fields=$this->businessUserFields&access_token=$accessToken" :
		"$this->graphIGUrl/me?fields=$this->personalUserFields&access_token=$accessToken";
	}

	private function getMediaURL( $accessToken, $user_id, $connectType, $limit = 200 ){
		return 'business' === $connectType ?
		"$this->graphFBUrl/$user_id/media?fields=$this->businessMediaFields&limit=$limit&access_token=$accessToken" :
		"$this->graphIGUrl/me/media?fields=$this->personalMediaFields&limit=$limit&access_token=$accessToken";
	}

	const TOKENS_OPTION = 'msfbp_instagram_access_tokens';
	// The 2 marks caches that hold only cleaned fields (1.0.11); the older entries are removed by msfbp_run_migrations.
	const FEED_CACHE    = 'msfbp_ig_feed2_';
	const LEGACY_CACHE  = 'msfbp_ig_legacy_feed2';

	function __construct(){
		add_action( 'init', [$this, 'onInit'] );
		add_action( 'wp_ajax_msfbp_instagram_legacy_feed', [$this, 'ajaxRequest'] );
		add_action( 'wp_ajax_nopriv_msfbp_instagram_legacy_feed', [$this, 'ajaxRequest'] );
		add_action( 'wp_ajax_msfbp_instagram_clear_cache', [$this, 'deleteTransient'] );
		add_action( 'wp_ajax_msfbp_instagram_feed', [$this, 'ajaxFeed'] );
		add_action( 'wp_ajax_nopriv_msfbp_instagram_feed', [$this, 'ajaxFeed'] );
	}

	// The block's cache time, kept between 5 minutes and 7 days: Instagram's image links stop working after some days.
	public static function cacheSeconds( $time, $period ) {
		$units = [
			'minutes' => MINUTE_IN_SECONDS,
			'hours'   => HOUR_IN_SECONDS,
			'days'    => DAY_IN_SECONDS,
			'months'  => MONTH_IN_SECONDS,
			'years'   => YEAR_IN_SECONDS,
		];
		$time    = absint( $time );
		$period  = sanitize_key( (string) $period );
		$seconds = $time ? $time * ( $units[ $period ] ?? MINUTE_IN_SECONDS ) : 30 * MINUTE_IN_SECONDS;

		return min( max( $seconds, 5 * MINUTE_IN_SECONDS ), 7 * DAY_IN_SECONDS );
	}

	private static function cryptKey() {
		return hash( 'sha256', wp_salt( 'auth' ) . '|msfbp-instagram-feed', true );
	}

	// What the page gets instead of the token: the token and the cache time, encrypted with a key only the server has. Nothing is stored, and a visitor can change neither.
	public static function encodeRef( $token, $cache ) {
		$nonce = random_bytes( SODIUM_CRYPTO_SECRETBOX_NONCEBYTES );
		$box   = sodium_crypto_secretbox( wp_json_encode( [ 't' => (string) $token, 'c' => (int) $cache ] ), $nonce, self::cryptKey() );

		// Base64url of the encrypted bytes, so the reference fits in an attribute.
		return rtrim( strtr( base64_encode( $nonce . $box ), '+/', '-_' ), '=' ); // phpcs:ignore WordPress.PHP.DiscouragedPHPFunctions.obfuscation_base64_encode -- encodes ciphertext, not code.
	}

	private static function decodeRef( $ref ) {
		$ref = strtr( $ref, '-_', '+/' );
		// phpcs:ignore WordPress.PHP.DiscouragedPHPFunctions.obfuscation_base64_decode -- decodes the reference made by encodeRef().
		$raw = base64_decode( str_pad( $ref, strlen( $ref ) + ( 4 - strlen( $ref ) % 4 ) % 4, '=' ), true );
		if ( false === $raw || strlen( $raw ) <= SODIUM_CRYPTO_SECRETBOX_NONCEBYTES + SODIUM_CRYPTO_SECRETBOX_MACBYTES ) {
			return null;
		}

		try {
			$json = sodium_crypto_secretbox_open( substr( $raw, SODIUM_CRYPTO_SECRETBOX_NONCEBYTES ), substr( $raw, 0, SODIUM_CRYPTO_SECRETBOX_NONCEBYTES ), self::cryptKey() );
		} catch ( Exception $e ) {
			return null;
		}
		$data = false === $json ? null : json_decode( $json, true );

		if ( ! is_array( $data ) || empty( $data['t'] ) || ! is_string( $data['t'] ) ) {
			return null;
		}
		return [ 'token' => $data['t'], 'cache' => min( max( (int) ( $data['c'] ?? 0 ), 5 * MINUTE_IN_SECONDS ), 7 * DAY_IN_SECONDS ) ];
	}

	// Tokens saved in the dashboard.
	public static function savedTokens() {
		$tokens = [];
		$saved  = get_option( self::TOKENS_OPTION, [] );
		foreach ( is_array( $saved ) ? $saved : [] as $item ) {
			if ( is_array( $item ) && isset( $item['value'] ) && is_string( $item['value'] ) && '' !== $item['value'] ) {
				$tokens[] = $item['value'];
			}
		}
		return $tokens;
	}

	// The dashboard token a block's tokenId names, or ''. Blocks keep only this id, never the token.
	public static function tokenById( $id ) {
		if ( ! is_string( $id ) || '' === $id ) {
			return '';
		}
		$saved = class_exists( 'MSFBP_Instagram_Tokens' ) ? MSFBP_Instagram_Tokens::tokens() : get_option( self::TOKENS_OPTION, [] );
		foreach ( is_array( $saved ) ? $saved : [] as $item ) {
			if ( is_array( $item ) && isset( $item['id'], $item['value'] ) && hash_equals( (string) $item['id'], $id ) && is_string( $item['value'] ) ) {
				return $item['value'];
			}
		}
		return '';
	}

	// A page gets a reference only for a token the site knows: a dashboard token, or the token of a block in a published post shown to a visitor.
	// The block renderer and previews (REST requests) get none for other tokens, so they cannot make the feed request cache a token they choose.
	public static function canMintRef( $token ) {
		if ( ! is_string( $token ) || '' === $token ) {
			return false;
		}
		if ( in_array( $token, self::savedTokens(), true ) ) {
			return true;
		}
		return ! wp_is_serving_rest_request() && ! wp_is_json_request() && ! is_preview() && 'publish' === get_post_status( get_the_ID() );
	}

	// Only the fields the feed shows, each cleaned, are kept and cached: a remote answer is never stored as it came.
	private static function cleanText( $text, $max = 2200 ) {
		$text = is_scalar( $text ) ? (string) $text : '';
		// Plain text: tags and control characters go, line breaks stay. A lone "<" (as in "<3") is kept as it was, not as "&lt;",
		// because the feed shows the text as text.
		return mb_substr( str_replace( '&lt;', '<', sanitize_textarea_field( $text ) ), 0, $max );
	}

	private static function cleanUser( $user ) {
		$user = is_array( $user ) ? $user : [];
		$keep = [
			'id'                  => preg_replace( '/\D/', '', (string) ( $user['id'] ?? '' ) ),
			'username'           => preg_replace( '/[^A-Za-z0-9._]/', '', (string) ( $user['username'] ?? '' ) ),
			'profile_picture_url' => esc_url_raw( (string) ( $user['profile_picture_url'] ?? '' ), [ 'https' ] ),
		];
		if ( isset( $user['connectType'] ) ) {
			$keep['connectType'] = 'business' === $user['connectType'] ? 'business' : 'personal';
		}
		return array_filter( $keep, 'strlen' );
	}

	private static function cleanMedia( $items ) {
		$clean = [];
		foreach ( is_array( $items ) ? $items : [] as $item ) {
			if ( ! is_array( $item ) ) {
				continue;
			}
			$type = (string) ( $item['media_type'] ?? '' );
			$one  = [
				'id'            => preg_replace( '/\D/', '', (string) ( $item['id'] ?? '' ) ),
				'media_type'    => in_array( $type, [ 'IMAGE', 'VIDEO', 'CAROUSEL_ALBUM' ], true ) ? $type : 'IMAGE',
				'media_url'     => esc_url_raw( (string) ( $item['media_url'] ?? '' ), [ 'https' ] ),
				'thumbnail_url' => esc_url_raw( (string) ( $item['thumbnail_url'] ?? '' ), [ 'https' ] ),
				'permalink'     => esc_url_raw( (string) ( $item['permalink'] ?? '' ), [ 'https' ] ),
				'caption'       => self::cleanText( $item['caption'] ?? '' ),
				'timestamp'     => sanitize_text_field( (string) ( $item['timestamp'] ?? '' ) ),
			];
			if ( isset( $item['children']['data'] ) ) {
				$one['children'] = [ 'data' => self::cleanMedia( $item['children']['data'] ) ];
			}
			$clean[] = $one;
		}
		return $clean;
	}

	private static function cleanCursors( $cursors ) {
		$cursors = is_array( $cursors ) ? $cursors : [];
		return array_map( function ( $c ) {
			return preg_replace( '/[^A-Za-z0-9_\-=]/', '', (string) $c );
		}, array_intersect_key( $cursors, [ 'before' => 1, 'after' => 1 ] ) );
	}

	// Profile and media of one account, fetched on the server so the token stays here.
	private function fetchFeed( $token ) {
		$args = [ 'timeout' => 15 ];

		$userRes = wp_remote_get( 'https://graph.instagram.com/me?' . http_build_query( [
			'fields'       => 'id,username,media_count,account_type',
			'access_token' => $token,
		] ), $args );
		$user = is_wp_error( $userRes ) ? null : json_decode( wp_remote_retrieve_body( $userRes ), true );

		if ( ! is_array( $user ) || empty( $user['username'] ) ) {
			$message = is_array( $user ) && isset( $user['error']['message'] ) ? $user['error']['message'] : 'Could not load the Instagram account.';
			return [ [ 'user' => [ 'error' => [ 'message' => sanitize_text_field( $message ) ] ], 'userData' => (object) [] ], false ];
		}

		$mediaRes = wp_remote_get( 'https://graph.instagram.com/me/media?' . http_build_query( [
			'fields'       => 'id,username,media_type,media_url,thumbnail_url,caption,permalink,timestamp,children{id,media_type,media_url,thumbnail_url,permalink,timestamp}',
			'access_token' => $token,
			'limit'        => 100,
		] ), $args );
		$media = is_wp_error( $mediaRes ) ? null : json_decode( wp_remote_retrieve_body( $mediaRes ), true );
		$ok    = is_array( $media ) && isset( $media['data'] ) && is_array( $media['data'] );

		$user = self::cleanUser( $user );
		$data = [
			'user'     => $user,
			'userData' => [
				$user['username'] ?? '' => [
					'media' => $ok ? self::cleanMedia( $media['data'] ) : [],
					'page'  => $ok && isset( $media['paging']['cursors'] ) ? self::cleanCursors( $media['paging']['cursors'] ) : [],
				],
			],
		];

		return [ $data, $ok ];
	}

	// The feed of one block. The page sends its encrypted reference. A token itself is accepted from the editor preview (edit_posts and nonce), or if it is a dashboard token (pages cached before this change).
	public function ajaxFeed() {
		// phpcs:disable WordPress.Security.NonceVerification.Missing -- public, read-only feed already shown on the page; the nonce is checked below where a token is sent.
		$ref    = isset( $_POST['ref'] ) && is_string( $_POST['ref'] ) ? substr( preg_replace( '/[^A-Za-z0-9_\-]/', '', sanitize_text_field( wp_unslash( $_POST['ref'] ) ) ), 0, 4096 ) : '';
		$token  = isset( $_POST['token'] ) && is_string( $_POST['token'] ) ? sanitize_text_field( wp_unslash( $_POST['token'] ) ) : '';
		$id     = isset( $_POST['id'] ) && is_string( $_POST['id'] ) ? sanitize_key( wp_unslash( $_POST['id'] ) ) : '';
		$nonce  = isset( $_POST['nonce'] ) && is_string( $_POST['nonce'] ) ? sanitize_text_field( wp_unslash( $_POST['nonce'] ) ) : '';
		$time   = isset( $_POST['cacheTime'] ) ? absint( $_POST['cacheTime'] ) : 0;
		$period = isset( $_POST['cacheTimePeriod'] ) ? sanitize_key( wp_unslash( $_POST['cacheTimePeriod'] ) ) : '';
		// phpcs:enable WordPress.Security.NonceVerification.Missing

		$feed = '' !== $ref ? self::decodeRef( $ref ) : null;
		// Only a token the site itself knows (a page's reference or a dashboard token) may be cached, so a request cannot add cache entries.
		$store = (bool) $feed;

		$editor = current_user_can( 'edit_posts' ) && wp_verify_nonce( $nonce, 'msfbp_authorization' );

		// The editor preview of a block that names a dashboard token by its id.
		if ( ! $feed && '' !== $id && $editor ) {
			$saved = self::tokenById( $id );
			if ( '' !== $saved ) {
				$feed  = [ 'token' => $saved, 'cache' => self::cacheSeconds( $time, $period ) ];
				$store = true;
			}
		}

		if ( ! $feed && '' !== $token ) {
			$saved  = in_array( $token, self::savedTokens(), true );
			if ( $editor || $saved ) {
				$feed  = [ 'token' => $token, 'cache' => $editor ? self::cacheSeconds( $time, $period ) : 30 * MINUTE_IN_SECONDS ];
				$store = $saved;
			}
		}

		if ( ! $feed ) {
			wp_send_json_error( __( 'Unknown account', 'my-social-feeds' ), 403 );
		}

		$key  = self::FEED_CACHE . md5( $feed['token'] );
		$data = get_transient( $key );

		if ( false === $data ) {
			list( $data, $ok ) = $this->fetchFeed( $feed['token'] );
			// A failed request is kept only briefly, so a broken account does not call Instagram on every page view.
			if ( $store ) {
				set_transient( $key, $data, $ok ? $feed['cache'] : 5 * MINUTE_IN_SECONDS );
			}
		}

		wp_send_json_success( $data );
	}

	// Accounts saved by the older Instagram Feed Block plugin (its option ifbData, only read here).
	function ajaxRequest() {
		$ifbData = json_decode( get_option( 'ifbData' ), true );
		$accounts = $ifbData['iAccounts'] ?? [];
		$cacheTime = $ifbData['iCacheTime'] ?? 1800;
	
		$key = self::LEGACY_CACHE;
	
		// Check if transient data exists
		$transientData = get_transient( $key );
	
		// A cached error counts as a hit too, so a broken account is not retried on every request.
		if ( is_array( $transientData ) && ! empty( $transientData ) ) {
			$response = [
				'success' => empty( $transientData['error'] ),
				'data'    => $transientData,
			];
		} else {
			$users = [];
			$usersData = [];
			$error = '';

			foreach ( $accounts as $account ) {
				if ( ! is_array( $account ) ) {
					continue;
				}
				$access_token = $account['access_token'] ?? '';
				$user_id      = $account['user_id'] ?? '';
				$connectType  = $account['connectType'] ?? 'personal';

				// Retrieve user data
				$userURL = $this->getUserURL( $access_token, $user_id, $connectType );
				$userRes = wp_remote_get( $userURL, [ 'timeout' => 10 ] );
				$user = json_decode( wp_remote_retrieve_body( $userRes ), true );
				$user = is_array( $user ) ? $user : [];
				$user['connectType'] = $connectType;
				
				// Retrieve media data
				$userDataURL = $this->getMediaURL( $access_token, $user_id, $connectType );
				$userDataRes = wp_remote_get( $userDataURL, [ 'timeout' => 10 ] );
				$userData = json_decode( wp_remote_retrieve_body( $userDataRes ), true );

				// Set to array
				if( ! empty( $user['username'] ) ){
					$user    = self::cleanUser( $user );
					$users[] = $user;

					$username = $user['username'] ?? '';
					$usersData[$username] = [
						'media' => self::cleanMedia( $userData['data'] ?? [] ),
						'page'  => self::cleanCursors( $userData['paging']['cursors'] ?? [] ),
					];
				}else{
					// Also when the request itself failed (no answer), so the error is cached.
					$error = sanitize_text_field( (string) ( $user['error']['message'] ?? 'Could not load the Instagram account.' ) );
				}
			}

			$instagramData = array_filter([ 'users' => $users, 'usersData' => $usersData, 'error' => $error ], function ( $value ) {
				return !empty($value);
			});
	
			// An error is kept for 10 minutes, so a broken account is retried at most that often.
			set_transient( $key, $instagramData, $error ? 10 * MINUTE_IN_SECONDS : $cacheTime );
	
			$response = [
				'success' => $error ? false : true,
				'data'    => $instagramData
			];
		}
	
		wp_send_json( $response );
	}

	function deleteTransient() {
		// Only users who can manage the site may flush the feed cache.
		// This prevents anonymous visitors from forcing repeated Instagram/Graph
		// API refetches (rate-limit abuse / DoS).
		check_ajax_referer( 'msfbp_authorization', 'nonce' );
		if ( ! current_user_can( 'manage_options' ) ) {
			wp_send_json_error( __( 'Unauthorized', 'my-social-feeds' ), 403 );
		}

		delete_transient( self::LEGACY_CACHE );
		foreach ( self::savedTokens() as $token ) {
			delete_transient( self::FEED_CACHE . md5( $token ) );
		}

		wp_send_json_success();
	}

	function onInit() {
		// Peekbox lightbox (bPlugins, MIT), used by the TikTok and Pinterest blocks. Its CSS is built from
		// public/vendor/peekbox/peekbox.css with the root rules scoped to Peekbox's <dialog> (bin/peekbox-css.js).
		wp_register_script( 'msfbp-peekbox', MSFBP_PUBLIC_URL . 'vendor/peekbox/peekbox.umd.js', [], '1.1.1', [ 'in_footer' => true ] );
		wp_register_style( 'msfbp-peekbox', MSFBP_DIR_URL . 'build/peekbox.css', [], '1.1.1-' . MSFBP_VERSION );
	}
}
new MSFBP_Instagram();
