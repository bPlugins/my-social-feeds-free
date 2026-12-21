<?php
if ( ! defined('ABSPATH') ) exit;

if ( ! class_exists('TTPTiktokAPI') ) {
    class TTPTiktokAPI {

    protected $user_info_endpoint  = 'https://open.tiktokapis.com/v2/user/info/';
    protected $video_list_endpoint = 'https://open.tiktokapis.com/v2/video/list/';

    protected $user_info_fields;
    protected $video_list_fields;

    const MAX_COUNT   = 20;
    const ERROR_CACHE = 300; // 5 minutes

    public function __construct() {

        $this->migrate_old_single_account();

        $this->user_info_fields  = 'open_id,avatar_url,display_name,bio_description,profile_deep_link,is_verified,follower_count,following_count,likes_count,video_count';
        $this->video_list_fields = 'id,cover_image_url,create_time,share_url,video_description,like_count,comment_count,share_count,view_count';

        add_action('admin_init', [$this, 'handle_oauth_callback']);
        add_action('init', [$this, 'refresh_tokens']);

        // AJAX
        add_action('wp_ajax_ttp_get_accounts', [$this, 'get_accounts']);
        add_action('wp_ajax_ttp_tiktok_videos', [$this, 'get_videos']);
        add_action('wp_ajax_nopriv_ttp_tiktok_videos', [$this, 'get_videos']);

        add_action('wp_ajax_ttp_tiktok_clear', [$this, 'clear_cache']);
        add_action('wp_ajax_ttp_remove_account', [$this, 'remove_account']);
    }
    
    private function migrate_old_single_account() {

        // ✅ one-time
        if ( get_option('ttp_tiktok_accounts_migrated') ) {
            return;
        }

        // Old transients (single account system)
        $old_data  = get_transient('ttp_tiktok_authorized_data');
        $old_token = get_transient('ttp_tiktok_access_token');

        if ( ! $old_data || ! $old_token ) {
            update_option('ttp_tiktok_accounts_migrated', true);
            return;
        }

        // old_data structure maybe has data wrapper
        if ( isset($old_data['data']) ) {
            $old_data = $old_data['data'];
        }

        // open_id না থাকলে migrate না
        if ( empty($old_data['open_id']) ) {
            update_option('ttp_tiktok_accounts_migrated', true);
            return;
        }

        $accounts = get_option('ttp_tiktok_accounts', []);
        if ( ! is_array($accounts) ) $accounts = [];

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

        update_option('ttp_tiktok_accounts', $accounts);

        // Clean old transients
        delete_transient('ttp_tiktok_authorized_data');
        delete_transient('ttp_tiktok_access_token');
        delete_transient('ttp_tiktok_user_info');
        delete_transient('ttp_tiktok_videos');

        update_option('ttp_tiktok_accounts_migrated', true);
    }

    /* =====================================================
     * OAUTH CALLBACK (SAVE ACCOUNT)
     * ===================================================== */
    public function handle_oauth_callback() {

        // ✅ Correct nonce check (missing OR invalid)
        $nonce = isset($_GET['nonce']) ? sanitize_text_field(wp_unslash($_GET['nonce'])) : '';
        if ( empty($nonce) || ! wp_verify_nonce($nonce, 'ttp_data_get_nonce') ) {
            return;
        }

        // Only administrators may connect / store a TikTok account (which persists access tokens).
        if ( ! current_user_can('manage_options') ) {
            return;
        }

        if ( ! isset($_GET['data']) ) return;

        // sanitize_text_field strips json chars; don't use it here
        $raw = wp_unslash($_GET['data']);
        $payload = json_decode($raw, true);
        $data = $payload['data'] ?? $payload;

        if ( empty($data['open_id']) || empty($data['access_token']) ) return;

        $open_id = sanitize_text_field($data['open_id']);
        $access  = sanitize_text_field($data['access_token']);
        $refresh = sanitize_text_field($data['refresh_token'] ?? '');

        $accounts = get_option('ttp_tiktok_accounts', []);
        if ( ! is_array($accounts) ) $accounts = [];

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
        }

        $accounts[$open_id] = [
            'account_id'     => $open_id,
            'display_name'   => sanitize_text_field($user['display_name'] ?? ''),
            'avatar_url'     => esc_url_raw($user['avatar_url'] ?? ''),
            'follower_count' => intval($user['follower_count'] ?? 0),
            'access_token'   => $access,
            'refresh_token'  => $refresh,
            'expires_at'     => time() + (60 * 60 * 20),
            'created_at'     => time(),
        ];

        update_option('ttp_tiktok_accounts', $accounts);

        // ✅ also mark migrated (so old transient path doesn't rerun)
        update_option('ttp_tiktok_accounts_migrated', true);
    }

    /* =====================================================
     * REFRESH TOKENS (MULTI)
     * ===================================================== */
    public function refresh_tokens() {

        $accounts = get_option('ttp_tiktok_accounts', []);
        if ( ! is_array($accounts) ) return;

        foreach ( $accounts as $id => $acc ) {

            $expires = intval($acc['expires_at'] ?? 0);
            if ( time() < $expires ) continue;

            $refresh = $acc['refresh_token'] ?? '';
            if ( empty($refresh) ) continue;

            $response = wp_remote_post(
                'https://api.bplugins.com/wp-json/tiktok/v1/refresh-token',
                [
                    'timeout' => 45,
                    'body'    => ['refresh_token' => $refresh],
                ]
            );

            if ( is_wp_error($response) ) continue;

            $body = json_decode(wp_remote_retrieve_body($response), true);
            if ( empty($body['access_token']) ) continue;

            $accounts[$id]['access_token'] = sanitize_text_field($body['access_token']);
            $accounts[$id]['expires_at']   = time() + (60 * 60 * 20);
        }
        update_option('ttp_tiktok_accounts', $accounts);
    }

    public function get_accounts() { 
 
        $nonce = isset($_GET['nonce']) ? sanitize_text_field(wp_unslash($_GET['nonce'])) : '';
        if ( ! wp_verify_nonce($nonce, 'ttp_public_video_nonce') ) {
            wp_send_json_error('Invalid security token.', 403);
        }

        if ( ! current_user_can('manage_options') ) {
            wp_send_json_error('Unauthorized access.', 403);
        }

        $accounts = get_option('ttp_tiktok_accounts', []);
        if ( empty($accounts) ) {
            $this->migrate_old_single_account();
            $accounts = get_option('ttp_tiktok_accounts', []);
        }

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

        // ✅ frontend/backend both must use same nonce key
        $nonce = sanitize_text_field(wp_unslash($_GET['nonce'] ?? ''));
        if ( ! wp_verify_nonce($nonce, 'ttp_public_video_nonce') ) {
            wp_send_json_error(['message' => 'Invalid nonce']);
        }

        $account_id = sanitize_text_field($_GET['account_id'] ?? '');
        $accounts   = get_option('ttp_tiktok_accounts', []);
        if ( ! is_array($accounts) ) $accounts = [];

        if ( empty($account_id) || ! isset($accounts[$account_id]) ) {
            wp_send_json_success(['videos' => [], 'user_info' => ['user' => []]]);
        }

        $token = $accounts[$account_id]['access_token'] ?? '';
        if ( empty($token) ) {
            wp_send_json_error(['message' => 'Missing access token']);
        }

        // Fixed cache times, as in Feeds for TikTok: the request's profileCacheTime/videoCacheTime come from visitors and are not used.
        $profileCacheTime = 5 * HOUR_IN_SECONDS;
        $videoCacheTime   = HOUR_IN_SECONDS;
        $max_count        = min( max( absint( $_GET['max_count'] ?? 12 ), 1 ), self::MAX_COUNT );

        /* ---------- USER INFO ---------- */
        $user_info = get_transient("ttp_tiktok_user_{$account_id}");
        if ( $user_info === false ) {

            $response = wp_remote_get(
                add_query_arg(['fields' => $this->user_info_fields], $this->user_info_endpoint),
                [
                    'timeout' => 20,
                    'headers' => [
                        'Authorization' => "Bearer {$token}",
                        'Content-Type'  => 'application/json',
                    ],
                ]
            );

            if ( is_wp_error($response) ) {
                wp_send_json_error(['message' => $response->get_error_message()]);
            }

            $body = json_decode(wp_remote_retrieve_body($response), true);

            // ✅ IMPORTANT: data.user (not data)
            $user_info = $body['data']['user'] ?? [];

            // An error from TikTok is kept only for a few minutes.
            set_transient("ttp_tiktok_user_{$account_id}", $user_info, $this->is_ok($body) ? $profileCacheTime : self::ERROR_CACHE);
        }

        /* ---------- VIDEOS ---------- */
        // TikTok's cursor is a number.
        $cursor = ! empty($_GET['cursor']) ? preg_replace('/\D/', '', sanitize_text_field(wp_unslash($_GET['cursor']))) : '';
        // One cache per video count, so desktop and mobile each get their own number of videos.
        $videos_key  = "ttp_tiktok_videos_{$account_id}_{$max_count}";
        $cursors_key = "ttp_tiktok_cursors_{$account_id}";

        // Only a cursor that this site got from TikTok is used, and each page is cached, so a visitor cannot make TikTok calls with made-up cursors.
        if ( $cursor ) {
            $allowed = get_transient($cursors_key);
            if ( ! is_array($allowed) || ! in_array("{$max_count}:{$cursor}", $allowed, true) ) {
                wp_send_json_error(['message' => 'Invalid cursor'], 400);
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
                    'timeout' => 20,
                    'headers' => [
                        'Authorization' => "Bearer {$token}",
                        'Content-Type'  => 'application/json',
                    ],
                    'body' => wp_json_encode($payload),
                ]
            );

            if ( is_wp_error($response) ) {
                wp_send_json_error(['message' => $response->get_error_message()]);
            }

            $body   = json_decode(wp_remote_retrieve_body($response), true);
            $videos = $body['data'] ?? [];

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
        if (!wp_verify_nonce($nonce, 'ttp_fetch_data_nonce') || !current_user_can('manage_options')) {
                wp_send_json_error('invalid access');
        }

        $action     = sanitize_text_field($_GET['action_type'] ?? 'clear_cache');
        $account_id = sanitize_text_field($_GET['account_id'] ?? '');

        if ( $action === 'clear_cache' ) {
            if ( empty($account_id) ) {
                wp_send_json_error(['message' => 'Missing account id']);
            }

            $this->delete_account_cache($account_id);

            wp_send_json_success(['cleared' => true, 'account_id' => $account_id]);
        }

        wp_send_json_success(['cleared' => false]);
    }

    public function remove_account() {

         // 1. Check Nonce (Note: usually POST for destructive actions)
        $nonce = sanitize_text_field(wp_unslash($_POST['nonce'] ?? $_GET['nonce'] ?? ''));
        if ( ! wp_verify_nonce($nonce, 'ttp_fetch_data_nonce') ) {
            wp_send_json_error('Invalid security token.', 403);
        }

        // 2. Check Permissions
        if ( ! current_user_can('manage_options') ) {
            wp_send_json_error('Unauthorized access.', 403);
        }

        $account_id = sanitize_text_field($_POST['account_id'] ?? '');
        $accounts   = get_option('ttp_tiktok_accounts', []);
        if ( ! is_array($accounts) ) $accounts = [];

        if ( $account_id && isset($accounts[$account_id]) ) {
            unset($accounts[$account_id]);
            update_option('ttp_tiktok_accounts', $accounts);

            $this->delete_account_cache($account_id);
        }
        wp_send_json_success();
    }

    // TikTok answers with error.code "ok" when the request worked.
    private function is_ok( $body ) {
        return is_array( $body ) && isset( $body['data'] ) && ( ! isset( $body['error']['code'] ) || 'ok' === $body['error']['code'] );
    }

    private function delete_account_cache( $account_id ) {
        delete_transient("ttp_tiktok_user_{$account_id}");
        delete_transient("ttp_tiktok_videos_{$account_id}");
        delete_transient("ttp_tiktok_cursors_{$account_id}");
        for ( $count = 1; $count <= self::MAX_COUNT; $count++ ) {
            delete_transient("ttp_tiktok_videos_{$account_id}_{$count}");
        }
    }
    }
new TTPTiktokAPI();
}
