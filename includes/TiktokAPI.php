<?php
if ( ! defined('ABSPATH') ) exit;

class MSFBP_TikTok_API {

    protected $user_info_endpoint  = 'https://open.tiktokapis.com/v2/user/info/';
    protected $video_list_endpoint = 'https://open.tiktokapis.com/v2/video/list/';

    protected $user_info_fields;
    protected $video_list_fields;

    const MAX_COUNT   = 20;
    const ERROR_CACHE = 300; // 5 minutes

    // Accepted shapes of what TikTok and the sign-in service send back.
    const OPEN_ID_PATTERN = '/^[A-Za-z0-9._\-]{6,128}$/';
    const TOKEN_PATTERN   = '/^[A-Za-z0-9._\-|:!*]{20,1024}$/';

    // Cache keys. The 2 marks caches that hold only cleaned fields (1.0.11); the older keys are removed by msfbp_run_migrations.
    const USER_CACHE   = 'msfbp_tiktok_user2_';
    const VIDEOS_CACHE = 'msfbp_tiktok_videos2_';

    // Connected accounts. Versions before 1.0.10 kept them in ttp_tiktok_accounts, the option name of Feeds for TikTok:
    // msfbp_run_migrations copies them, for a site that used them here, or after an administrator's click. The old option is left as it is.
    const ACCOUNTS        = 'msfbp_tiktok_accounts';
    const MIGRATED        = 'msfbp_tiktok_accounts_migrated';
    const LEGACY_MIGRATED = 'ttp_tiktok_accounts_migrated';

    public function __construct() {

        $this->user_info_fields  = 'open_id,avatar_url,display_name,bio_description,profile_deep_link,is_verified,follower_count,following_count,likes_count,video_count';
        $this->video_list_fields = 'id,cover_image_url,create_time,share_url,video_description,like_count,comment_count,share_count,view_count';

        add_action('init', [$this, 'migrate_old_single_account'], 5);
        add_action('admin_init', [$this, 'handle_oauth_callback']);
        add_action('init', [$this, 'refresh_tokens']);

        // AJAX
        add_action('wp_ajax_msfbp_tiktok_accounts', [$this, 'get_accounts']);
        add_action('wp_ajax_msfbp_tiktok_videos', [$this, 'get_videos']);
        add_action('wp_ajax_nopriv_msfbp_tiktok_videos', [$this, 'get_videos']);

        add_action('wp_ajax_msfbp_tiktok_clear', [$this, 'clear_cache']);
        add_action('wp_ajax_msfbp_tiktok_remove_account', [$this, 'remove_account']);
    }

    private static function accounts() {
        // Never the accounts of Feeds for TikTok: LegacyData.php copies them, for a site that used them here or after an administrator's click.
        $accounts = get_option(self::ACCOUNTS, []);
        return is_array($accounts) ? $accounts : [];
    }

    // The ID of the first connected account, or ''.
    public static function first_account_id() {
        $accounts = self::accounts();
        $first    = reset( $accounts );
        return is_array( $first ) ? sanitize_text_field( (string) ( $first['account_id'] ?? '' ) ) : '';
    }

    private static function save_accounts( $accounts ) {
        update_option(self::ACCOUNTS, $accounts);
    }
    
    // Versions with a single account kept it in two transients. They are read once; Feeds for TikTok may still use them, so they stay.
    public function migrate_old_single_account() {

        // Feeds for TikTok's account waits for an administrator's click (LegacyData.php).
        if ( 'ask' === get_option('msfbp_tiktok_import') ) {
            return;
        }

        if ( get_option(self::MIGRATED) || get_option(self::LEGACY_MIGRATED) ) {
            return;
        }

        // Old transients (single account system)
        $old_data  = get_transient('ttp_tiktok_authorized_data');
        $old_token = get_transient('ttp_tiktok_access_token');

        if ( ! $old_data || ! $old_token ) {
            update_option(self::MIGRATED, true);
            return;
        }

        // old_data structure maybe has data wrapper
        if ( isset($old_data['data']) ) {
            $old_data = $old_data['data'];
        }

        // open_id না থাকলে migrate না
        if ( empty($old_data['open_id']) ) {
            update_option(self::MIGRATED, true);
            return;
        }

        $accounts = self::accounts();

        $open_id = sanitize_text_field($old_data['open_id']);

        $accounts[$open_id] = [
            'account_id'     => $open_id,
            'display_name'   => sanitize_text_field($old_data['display_name'] ?? ''),
            'avatar_url'     => esc_url_raw($old_data['avatar_url'] ?? ''),
            'follower_count' => intval($old_data['follower_count'] ?? 0),
            'access_token'   => sanitize_text_field($old_token),
            'refresh_token'  => sanitize_text_field($old_data['refresh_token'] ?? ''),
            'expires_at'     => time() + (60 * 60 * 20),
            'created_at'     => time(),
        ];

        self::save_accounts($accounts);
        update_option(self::MIGRATED, true);
    }

    /* =====================================================
     * OAUTH CALLBACK (SAVE ACCOUNT)
     * ===================================================== */
    public function handle_oauth_callback() {

        // ✅ Correct nonce check (missing OR invalid)
        $nonce = isset($_GET['nonce']) ? sanitize_text_field(wp_unslash($_GET['nonce'])) : '';
        if ( empty($nonce) || ! wp_verify_nonce($nonce, 'msfbp_tiktok_connect') ) {
            return;
        }

        // Only administrators may connect / store a TikTok account (which persists access tokens).
        if ( ! current_user_can('manage_options') ) {
            return;
        }

        // JSON from the sign-in service, as one string: each field is checked below, after decoding.
        $raw = isset($_GET['data']) && is_string($_GET['data']) ? wp_unslash($_GET['data']) : ''; // phpcs:ignore WordPress.Security.ValidatedSanitizedInput.InputNotSanitized -- JSON, each field is checked below.
        if ( '' === $raw ) return;

        $payload = json_decode($raw, true);
        $data    = is_array($payload) && isset($payload['data']) && is_array($payload['data']) ? $payload['data'] : $payload;
        if ( ! is_array($data) ) return;

        $open_id = isset($data['open_id']) && is_string($data['open_id']) ? $data['open_id'] : '';
        $access  = isset($data['access_token']) && is_string($data['access_token']) ? $data['access_token'] : '';
        $refresh = isset($data['refresh_token']) && is_string($data['refresh_token']) ? $data['refresh_token'] : '';

        if ( ! preg_match(self::OPEN_ID_PATTERN, $open_id) || ! preg_match(self::TOKEN_PATTERN, $access) ) return;
        if ( '' !== $refresh && ! preg_match(self::TOKEN_PATTERN, $refresh) ) {
            $refresh = '';
        }

        $accounts = self::accounts();

        // ✅ Fetch user info now (for table display_name/avatar)
        $user_response = wp_remote_get(
            add_query_arg(['fields' => $this->user_info_fields], $this->user_info_endpoint),
            [
                'timeout' => 45,
                'headers' => [
                    'Authorization' => 'Bearer ' . $access,
                    'Content-Type'  => 'application/json',
                ],
            ]
        );

        $user = [];
        if ( ! is_wp_error($user_response) ) {
            $user_body = json_decode(wp_remote_retrieve_body($user_response), true);
            // IMPORTANT: data.user
            $user = $user_body['data']['user'] ?? [];
            $user = is_array($user) ? $user : [];
        }

        $accounts[$open_id] = [
            'account_id'     => $open_id,
            'display_name'   => sanitize_text_field($user['display_name'] ?? ''),
            'avatar_url'     => is_string($user['avatar_url'] ?? null) ? esc_url_raw($user['avatar_url'], ['https']) : '',
            'follower_count' => intval($user['follower_count'] ?? 0),
            'access_token'   => $access,
            'refresh_token'  => $refresh,
            'expires_at'     => time() + (60 * 60 * 20),
            'created_at'     => time(),
        ];

        self::save_accounts($accounts);

        // ✅ also mark migrated (so old transient path doesn't rerun)
        update_option(self::MIGRATED, true);

        // The tokens came in the address: load the page again without them, so they do not stay in the address bar or the browser history.
        wp_safe_redirect(remove_query_arg(['data', 'nonce']));
        exit;
    }

    /* =====================================================
     * REFRESH TOKENS (MULTI)
     * ===================================================== */
    public function refresh_tokens() {

        $accounts = self::accounts();
        $changed  = false;

        foreach ( $accounts as $id => $acc ) {

            $expires = intval($acc['expires_at'] ?? 0);
            if ( time() < $expires ) continue;

            $refresh = $acc['refresh_token'] ?? '';
            if ( empty($refresh) ) continue;

            // One try per account every 15 minutes, so a refresh that fails does not slow down every page.
            $lock = 'msfbp_tiktok_refresh_' . md5((string) $id);
            if ( get_transient($lock) ) continue;
            set_transient($lock, 1, 15 * MINUTE_IN_SECONDS);

            $response = wp_remote_post(
                'https://api.bplugins.com/wp-json/tiktok/v1/refresh-token',
                [
                    'timeout' => 15,
                    'body'    => ['refresh_token' => $refresh],
                ]
            );

            if ( is_wp_error($response) ) continue;

            $body = json_decode(wp_remote_retrieve_body($response), true);
            if ( ! is_array($body) || ! isset($body['access_token']) || ! is_string($body['access_token']) || ! preg_match(self::TOKEN_PATTERN, $body['access_token']) ) continue;

            $accounts[$id]['access_token'] = $body['access_token'];
            $accounts[$id]['expires_at']   = time() + (60 * 60 * 20);
            if ( isset($body['refresh_token']) && is_string($body['refresh_token']) && preg_match(self::TOKEN_PATTERN, $body['refresh_token']) ) {
                $accounts[$id]['refresh_token'] = $body['refresh_token'];
            }
            $changed = true;
            delete_transient($lock);
        }

        if ( $changed ) {
            self::save_accounts($accounts);
        }
    }

    public function get_accounts() { 
 
        $nonce = isset($_GET['nonce']) ? sanitize_text_field(wp_unslash($_GET['nonce'])) : '';
        if ( ! wp_verify_nonce($nonce, 'msfbp_tiktok_video') ) {
            wp_send_json_error(__( 'Invalid security token.', 'my-social-feeds' ), 403);
        }

        if ( ! current_user_can('manage_options') ) {
            wp_send_json_error(__( 'Unauthorized access.', 'my-social-feeds' ), 403);
        }

        $accounts = self::accounts();

        // ✅ টোকেনগুলো বাদ দিয়ে ফিল্টার করুন
        $sanitized_accounts = array_map(function($acc) {
            return [
                'account_id'     => $acc['account_id'],
                'display_name'   => $acc['display_name'],
                'avatar_url'     => $acc['avatar_url'],
                'follower_count' => $acc['follower_count'], 
                'created_at'     => $acc['created_at']
            ];
        }, array_values($accounts));

        wp_send_json_success($sanitized_accounts);
        // wp_send_json_success(array_values($accounts));
    }

    /* =====================================================
     * GET VIDEOS + USER INFO (ACCOUNT-WISE)
     * ===================================================== */
    public function get_videos() {

        // No nonce: a cached page would keep an old one. The request only reads, and only a connected account, a count of 1 to 20
        // and a stored cursor are accepted.
        // phpcs:disable WordPress.Security.NonceVerification.Recommended
        $account_id = sanitize_text_field(wp_unslash($_GET['account_id'] ?? ''));
        $accounts   = self::accounts();

        if ( empty($account_id) || ! isset($accounts[$account_id]) ) {
            wp_send_json_success(['videos' => [], 'user_info' => ['user' => []]]);
        }

        $token = $accounts[$account_id]['access_token'] ?? '';
        if ( empty($token) ) {
            wp_send_json_error(['message' => __( 'Missing access token', 'my-social-feeds' )]);
        }

        // Fixed cache times, as in Feeds for TikTok: the request's profileCacheTime/videoCacheTime come from visitors and are not used.
        $profileCacheTime = 5 * HOUR_IN_SECONDS;
        $videoCacheTime   = HOUR_IN_SECONDS;
        $max_count        = min( max( absint( wp_unslash( $_GET['max_count'] ?? 12 ) ), 1 ), self::MAX_COUNT );

        /* ---------- USER INFO ---------- */
        $user_key  = self::USER_CACHE . $account_id;
        $user_info = get_transient($user_key);
        if ( $user_info === false ) {

            $response = wp_remote_get(
                add_query_arg(['fields' => $this->user_info_fields], $this->user_info_endpoint),
                [
                    'timeout' => 10,
                    'headers' => [
                        'Authorization' => "Bearer {$token}",
                        'Content-Type'  => 'application/json',
                    ],
                ]
            );

            if ( is_wp_error($response) ) {
                // Cached briefly, so an unreachable TikTok is not called on every page view.
                set_transient($user_key, [], self::ERROR_CACHE);
                wp_send_json_error(['message' => __( 'TikTok could not be reached.', 'my-social-feeds' )]);
            }

            $body = json_decode(wp_remote_retrieve_body($response), true);

            // TikTok sends the profile in data.user. Only the fields the feed shows are kept.
            $user_info = self::clean_user($body['data']['user'] ?? []);

            // An error from TikTok is kept only for a few minutes.
            set_transient($user_key, $user_info, $this->is_ok($body) ? $profileCacheTime : self::ERROR_CACHE);
        }

        /* ---------- VIDEOS ---------- */
        // TikTok's cursor is a number.
        $cursor = ! empty($_GET['cursor']) ? preg_replace('/\D/', '', sanitize_text_field(wp_unslash($_GET['cursor']))) : '';
        // phpcs:enable WordPress.Security.NonceVerification.Recommended
        // One cache per video count, so desktop and mobile each get their own number of videos.
        $videos_key  = self::VIDEOS_CACHE . "{$account_id}_{$max_count}";
        $cursors_key = "msfbp_tiktok_cursors_{$account_id}";

        // Only a cursor that this site got from TikTok is used, and each page is cached, so a visitor cannot make TikTok calls with made-up cursors.
        if ( $cursor ) {
            $allowed = get_transient($cursors_key);
            if ( ! is_array($allowed) || ! in_array("{$max_count}:{$cursor}", $allowed, true) ) {
                wp_send_json_error(['message' => __( 'Invalid cursor', 'my-social-feeds' )], 400);
            }
            $videos_key .= "_c{$cursor}";
        }

        $videos = get_transient($videos_key);

        if ( $videos === false ) {

            $payload = [
                'max_count' => $max_count,
            ];
            if ( $cursor ) $payload['cursor'] = $cursor;

            $response = wp_remote_post(
                add_query_arg(['fields' => $this->video_list_fields], $this->video_list_endpoint),
                [
                    'timeout' => 10,
                    'headers' => [
                        'Authorization' => "Bearer {$token}",
                        'Content-Type'  => 'application/json',
                    ],
                    'body' => wp_json_encode($payload),
                ]
            );

            if ( is_wp_error($response) ) {
                set_transient($videos_key, [], self::ERROR_CACHE);
                wp_send_json_error(['message' => __( 'TikTok could not be reached.', 'my-social-feeds' )]);
            }

            $body   = json_decode(wp_remote_retrieve_body($response), true);
            $videos = self::clean_videos($body['data'] ?? []);

            set_transient($videos_key, $videos, $this->is_ok($body) ? $videoCacheTime : self::ERROR_CACHE);
        }

        // Remember the next page's cursor with its video count, so "Load More" can ask for exactly that page.
        if ( ! empty($videos['has_more']) && ! empty($videos['cursor']) ) {
            $next    = $max_count . ':' . preg_replace('/\D/', '', (string) $videos['cursor']);
            $allowed = get_transient($cursors_key);
            $allowed = is_array($allowed) ? $allowed : [];
            if ( ! in_array($next, $allowed, true) ) {
                $allowed[] = $next;
                set_transient($cursors_key, array_slice($allowed, -100), DAY_IN_SECONDS);
            }
        }

        wp_send_json_success([
            'videos' => $videos,
            'user_info' => [
                'user' => $user_info,
            ],
        ]);
    }

    public function clear_cache() {

        $nonce = sanitize_text_field(wp_unslash($_GET['nonce'] ?? ''));
        if (!wp_verify_nonce($nonce, 'msfbp_tiktok_data') || !current_user_can('manage_options')) {
                wp_send_json_error(__( 'invalid access', 'my-social-feeds' ));
        }

        $action     = sanitize_key(wp_unslash($_GET['action_type'] ?? 'clear_cache'));
        $account_id = sanitize_text_field(wp_unslash($_GET['account_id'] ?? ''));

        if ( $action === 'clear_cache' ) {
            if ( empty($account_id) ) {
                wp_send_json_error(['message' => __( 'Missing account id', 'my-social-feeds' )]);
            }
            // Only the caches of a connected account.
            if ( ! isset(self::accounts()[$account_id]) ) {
                wp_send_json_error(['message' => __( 'Unknown account', 'my-social-feeds' )], 400);
            }

            $this->delete_account_cache($account_id);

            wp_send_json_success(['cleared' => true, 'account_id' => $account_id]);
        }

        wp_send_json_success(['cleared' => false]);
    }

    public function remove_account() {

         // 1. Check Nonce (Note: usually POST for destructive actions)
        $nonce = sanitize_text_field(wp_unslash($_POST['nonce'] ?? $_GET['nonce'] ?? ''));
        if ( ! wp_verify_nonce($nonce, 'msfbp_tiktok_data') ) {
            wp_send_json_error(__( 'Invalid security token.', 'my-social-feeds' ), 403);
        }

        // 2. Check Permissions
        if ( ! current_user_can('manage_options') ) {
            wp_send_json_error(__( 'Unauthorized access.', 'my-social-feeds' ), 403);
        }

        $account_id = sanitize_text_field(wp_unslash($_POST['account_id'] ?? ''));
        $accounts   = self::accounts();

        if ( $account_id && isset($accounts[$account_id]) ) {
            unset($accounts[$account_id]);
            self::save_accounts($accounts);

            $this->delete_account_cache($account_id);
        }
        wp_send_json_success();
    }

    // TikTok answers with error.code "ok" when the request worked.
    private function is_ok( $body ) {
        return is_array( $body ) && isset( $body['data'] ) && ( ! isset( $body['error']['code'] ) || 'ok' === $body['error']['code'] );
    }

    private function delete_account_cache( $account_id ) {
        delete_transient(self::USER_CACHE . $account_id);
        // The pages behind "Load More", stored as "count:cursor".
        $cursors = get_transient("msfbp_tiktok_cursors_{$account_id}");
        foreach ( is_array($cursors) ? $cursors : [] as $entry ) {
            delete_transient(self::VIDEOS_CACHE . "{$account_id}_" . str_replace(':', '_c', (string) $entry));
        }
        delete_transient("msfbp_tiktok_cursors_{$account_id}");
        for ( $count = 1; $count <= self::MAX_COUNT; $count++ ) {
            delete_transient(self::VIDEOS_CACHE . "{$account_id}_{$count}");
        }
    }

    // Only the profile fields the feed shows, each cleaned.
    private static function clean_user( $user ) {
        $user = is_array($user) ? $user : [];
        $text = function ( $key, $max = 500 ) use ( $user ) {
            return msfbp_clean_remote_text($user[$key] ?? '', $max);
        };
        return [
            'display_name'      => $text('display_name', 200),
            'avatar_url'        => esc_url_raw((string) ($user['avatar_url'] ?? ''), ['https']),
            'profile_deep_link' => esc_url_raw((string) ($user['profile_deep_link'] ?? ''), ['https']),
            'bio_description'   => $text('bio_description'),
            'is_verified'       => ! empty($user['is_verified']),
            'follower_count'    => absint($user['follower_count'] ?? 0),
            'following_count'   => absint($user['following_count'] ?? 0),
            'likes_count'       => absint($user['likes_count'] ?? 0),
            'video_count'       => absint($user['video_count'] ?? 0),
        ];
    }

    // Only the video fields the feed shows, and the next page's cursor.
    private static function clean_videos( $data ) {
        $data   = is_array($data) ? $data : [];
        $videos = [];
        foreach ( isset($data['videos']) && is_array($data['videos']) ? $data['videos'] : [] as $video ) {
            if ( ! is_array($video) ) continue;
            $videos[] = [
                'id'                => preg_replace('/\D/', '', (string) ($video['id'] ?? '')),
                'cover_image_url'   => esc_url_raw((string) ($video['cover_image_url'] ?? ''), ['https']),
                'share_url'         => esc_url_raw((string) ($video['share_url'] ?? ''), ['https']),
                'video_description' => msfbp_clean_remote_text($video['video_description'] ?? '', 2200),
                'create_time'       => absint($video['create_time'] ?? 0),
                'like_count'        => absint($video['like_count'] ?? 0),
                'comment_count'     => absint($video['comment_count'] ?? 0),
                'share_count'       => absint($video['share_count'] ?? 0),
                'view_count'        => absint($video['view_count'] ?? 0),
            ];
        }
        return [
            'videos'   => $videos,
            'cursor'   => preg_replace('/\D/', '', (string) ($data['cursor'] ?? '')),
            'has_more' => ! empty($data['has_more']),
        ];
    }
}
new MSFBP_TikTok_API();

