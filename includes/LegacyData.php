<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Removes what versions before 1.0.10 stored: the opt-in screen's options, this plugin's entries in the
 * Freemius Lite SDK's shared options, and the BFCM notice's user meta.
 *
 * fs_lite_accounts and fs_lite_unique_id are shared by every plugin that ships Freemius Lite, so only this
 * plugin's entries are removed; the two options are deleted only when no other plugin's entry is left.
 * Feeds, tokens and accounts are kept.
 */
function msfbp_remove_legacy_data() {
	$slug = 'my-social-feeds';

	// Written by Freemius Lite 2.2.0 (its opt-in and marketing options were only read, never saved).
	delete_option( $slug . '-redirect' );
	delete_transient( $slug . '-activation-redirect' );

	$accounts = get_option( 'fs_lite_accounts' );
	if ( is_array( $accounts ) ) {
		$others = false;
		foreach ( $accounts as $key => $entries ) {
			// Users are listed by Freemius user ID, not by plugin: they go only with the whole option.
			if ( 'users' === $key || ! is_array( $entries ) ) {
				continue;
			}
			unset( $accounts[ $key ][ $slug ] );
			if ( ! empty( $accounts[ $key ] ) ) {
				$others = true;
			}
		}

		if ( $others ) {
			update_option( 'fs_lite_accounts', $accounts, false );
		} else {
			delete_option( 'fs_lite_accounts' );
			delete_option( 'fs_lite_unique_id' );
		}
	}

	delete_metadata( 'user', 0, 'msfbp_bfcm_2026_dismissed', '', true );
}

/**
 * Stored data changes, run once each after an update. msfbp_db_version holds the last step done.
 *
 * 1. Removes the opt-in, Freemius Lite and BFCM data of versions before 1.0.10 (msfbp_remove_legacy_data).
 * 2. Copies the TikTok accounts from ttp_tiktok_accounts, the option name shared with Feeds for TikTok, to this
 *    plugin's own msfbp_tiktok_accounts, if this site used My Social Feeds before. Otherwise an administrator is asked
 *    first. The old option is kept: Feeds for TikTok and older versions of My Social Feeds Pro read it.
 * 3. Gives each saved Instagram token the id that blocks now save instead of the token, and removes the feed
 *    caches of versions before 1.0.11, which held whole Instagram and TikTok answers. The new caches (keys with a 2)
 *    hold only the fields the feeds show. Old Pinterest caches expire within a week.
 */
function msfbp_run_migrations() {
	$version = (int) get_option( 'msfbp_db_version', 0 );
	if ( $version >= 3 ) {
		return;
	}

	// Only a site with accounts of Feeds for TikTok needs to know whether My Social Feeds was used before this update.
	// The signs are read before they are removed below.
	$msfbp_ask  = $version < 2 && ( get_option( 'ttp_tiktok_accounts' ) || get_transient( 'ttp_tiktok_access_token' ) );
	$msfbp_used = ! $msfbp_ask || msfbp_used_before();

	if ( $version < 1 && ( false !== get_option( 'my-social-feeds-redirect' ) || false !== get_option( 'my-social-feeds-opt_in' ) ) ) {
		msfbp_remove_legacy_data();
	}

	if ( $version < 2 ) {
		$accounts = get_option( 'ttp_tiktok_accounts' );
		if ( ! $msfbp_used && ( ! empty( $accounts ) || get_transient( 'ttp_tiktok_access_token' ) ) ) {
			// The accounts belong to Feeds for TikTok: nothing is copied or renewed until an administrator imports them.
			add_option( 'msfbp_tiktok_import', 'ask' );
		} elseif ( false === get_option( 'msfbp_tiktok_accounts' ) && is_array( $accounts ) ) {
			add_option( 'msfbp_tiktok_accounts', $accounts );
		}
		if ( false === get_option( 'msfbp_tiktok_accounts_migrated' ) && get_option( 'ttp_tiktok_accounts_migrated' ) ) {
			add_option( 'msfbp_tiktok_accounts_migrated', true );
		}
	}

	if ( $version < 3 ) {
		if ( class_exists( 'MSFBP_Instagram_Tokens' ) ) {
			MSFBP_Instagram_Tokens::tokens();
		}

		delete_transient( 'msfbp_ig_legacy_feed' );
		$tokens = get_option( 'msfbp_instagram_access_tokens', [] );
		foreach ( is_array( $tokens ) ? $tokens : [] as $item ) {
			if ( is_array( $item ) && isset( $item['value'] ) && is_string( $item['value'] ) ) {
				delete_transient( 'msfbp_ig_feed_' . md5( $item['value'] ) );
			}
		}

		$accounts = get_option( 'msfbp_tiktok_accounts', [] );
		foreach ( is_array( $accounts ) ? array_keys( $accounts ) : [] as $id ) {
			delete_transient( "msfbp_tiktok_user_{$id}" );
			delete_transient( "msfbp_tiktok_videos_{$id}" );
			for ( $count = 1; $count <= 20; $count++ ) {
				delete_transient( "msfbp_tiktok_videos_{$id}_{$count}" );
			}
		}
	}

	update_option( 'msfbp_db_version', 3 );
}
add_action( 'init', 'msfbp_run_migrations', 1 );

/**
 * Whether this site used My Social Feeds before the update: its Freemius Lite entries or Instagram tokens, a feed post
 * or a post holding the feed block (only this plugin has msfbp/my-social-feeds; the TikTok block name is shared).
 */
function msfbp_used_before() {
	$fs_accounts = get_option( 'fs_lite_accounts' );
	if ( false !== get_option( 'my-social-feeds-redirect' ) || false !== get_option( 'msfbp_instagram_access_tokens' )
		|| ( is_array( $fs_accounts ) && isset( $fs_accounts['plugin_data']['my-social-feeds'] ) ) ) {
		return true;
	}

	global $wpdb;
	// One query when the update runs; there is no API to search post content by block name.
	return (bool) $wpdb->get_var( // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery, WordPress.DB.DirectDatabaseQuery.NoCaching
		$wpdb->prepare(
			"SELECT ID FROM {$wpdb->posts} WHERE post_type = %s OR ( post_status NOT IN ( 'trash', 'auto-draft' ) AND post_content LIKE %s ) LIMIT 1",
			'msfbp',
			'%' . $wpdb->esc_like( '<!-- wp:msfbp/my-social-feeds' ) . '%'
		)
	);
}

/**
 * Asks an administrator, on this plugin's screens, before the TikTok accounts of Feeds for TikTok are used.
 */
function msfbp_tiktok_import_notice() {
	$screen = get_current_screen();
	if ( ! $screen || 'msfbp' !== $screen->post_type || ! current_user_can( 'manage_options' ) || 'ask' !== get_option( 'msfbp_tiktok_import' ) || get_option( 'msfbp_tiktok_accounts' ) ) {
		return;
	}

	printf(
		'<div class="notice notice-info"><p>%s</p><p><a class="button button-primary" href="%s">%s</a></p></div>',
		esc_html__( 'Feeds for TikTok has connected TikTok accounts. Import them to use them in My Social Feeds. Their tokens are then renewed through api.bplugins.com when they expire.', 'my-social-feeds' ),
		esc_url( wp_nonce_url( admin_url( 'admin-post.php?action=msfbp_import_tiktok' ), 'msfbp_import_tiktok' ) ),
		esc_html__( 'Import accounts', 'my-social-feeds' )
	);
}
add_action( 'admin_notices', 'msfbp_tiktok_import_notice' );

/**
 * Copies the accounts after the administrator's click. The old option is kept.
 */
function msfbp_import_tiktok_accounts() {
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_die( esc_html__( 'Unauthorized access.', 'my-social-feeds' ), '', [ 'response' => 403 ] );
	}
	check_admin_referer( 'msfbp_import_tiktok' );

	$accounts = get_option( 'ttp_tiktok_accounts' );
	if ( is_array( $accounts ) && $accounts && ! get_option( 'msfbp_tiktok_accounts' ) ) {
		update_option( 'msfbp_tiktok_accounts', $accounts );
	}
	// An account of an older Feeds for TikTok (kept in transients) is read on the next request.
	update_option( 'msfbp_tiktok_import', 'done' );

	wp_safe_redirect( admin_url( 'edit.php?post_type=msfbp&page=my-social-feeds-settings#/authorization-settings' ) );
	exit;
}
add_action( 'admin_post_msfbp_import_tiktok', 'msfbp_import_tiktok_accounts' );
