<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Block settings as JSON for a data-attributes attribute (escape it with esc_attr() when printing).
 * Quotes, <, > and & are \u escapes, and so are [ and ] inside text values: the page's content goes through
 * do_shortcode() after the blocks are rendered, so text such as "[gallery]" in a setting would otherwise be
 * expanded and break the JSON. JSON.parse() turns \u005B and \u005D back into [ and ].
 *
 * @param mixed $data Settings to encode.
 * @return string
 */
function msfbp_free_json_attribute( $data ) {
	$json = (string) wp_json_encode( $data, JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT );

	// Possessive, so a very long text cannot exhaust PCRE's backtracking and empty the feed.
	return (string) preg_replace_callback(
		'/"(?:[^"\\\\]++|\\\\.)*+"/',
		function ( $string ) {
			return str_replace( [ '[', ']' ], [ '\\u005B', '\\u005D' ], $string[0] );
		},
		$json
	);
}

/**
 * Plain text from a social network: tags and control characters go, line breaks stay.
 * sanitize_textarea_field() would also turn "<3 & more" into HTML codes and drop "%20", so a "<" that starts no complete
 * tag and every "%" are put aside first. The result is not safe HTML: it must be escaped where it is shown.
 *
 * @param mixed $text Text.
 * @param int   $max  Most characters to keep.
 * @return string
 */
function msfbp_clean_remote_text( $text, $max ) {
	$text = is_scalar( $text ) ? wp_check_invalid_utf8( (string) $text ) : '';
	$text = str_replace( [ "\u{E000}", "\u{E001}" ], '', $text );
	$text = (string) preg_replace( '/<(?![a-z\/!?][^>]*>)/i', "\u{E000}", $text );
	$text = sanitize_textarea_field( str_replace( '%', "\u{E001}", $text ) );

	$text = str_replace( [ "\u{E000}", "\u{E001}" ], [ '<', '%' ], $text );

	// The parts put aside may form a complete tag again: remove those until none is left.
	do {
		$before = $text;
		$text   = (string) preg_replace( '/<[a-z\/!?][^>]*>/i', '', $text );
	} while ( $before !== $text );

	return mb_substr( $text, 0, $max );
}
