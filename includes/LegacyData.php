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
 *    plugin's own msfbp_tiktok_accounts. The old option is kept: Feeds for TikTok and older versions of
 *    My Social Feeds Pro read it. Until this runs, MSFBP_TikTok_API reads the old option.
 * 3. Gives each saved Instagram token the id that blocks now save instead of the token, and removes the feed
 *    caches of versions before 1.0.11, which held whole Instagram and TikTok answers. The new caches (keys with a 2)
 *    hold only the fields the feeds show. Old Pinterest caches expire within a week.
 */
function msfbp_run_migrations() {
	$version = (int) get_option( 'msfbp_db_version', 0 );
	if ( $version >= 3 ) {
		return;
	}

	if ( $version < 1 && ( false !== get_option( 'my-social-feeds-redirect' ) || false !== get_option( 'my-social-feeds-opt_in' ) ) ) {
		msfbp_remove_legacy_data();
	}

	if ( $version < 2 ) {
		$accounts = get_option( 'ttp_tiktok_accounts' );
		if ( false === get_option( 'msfbp_tiktok_accounts' ) && is_array( $accounts ) ) {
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
