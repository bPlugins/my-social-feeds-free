<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

if ( ! function_exists( 'msfbp_json_attribute' ) ) {
	/**
	 * Block settings as JSON for a data-attributes attribute (escape it with esc_attr() when printing).
	 * Quotes, <, > and & are \u escapes, and so are [ and ] inside text values: the page's content goes through
	 * do_shortcode() after the blocks are rendered, so text such as "[gallery]" in a setting would otherwise be
	 * expanded and break the JSON. JSON.parse() turns \u005B and \u005D back into [ and ].
	 *
	 * @param mixed $data Settings to encode.
	 * @return string
	 */
	function msfbp_json_attribute( $data ) {
		$json = (string) wp_json_encode( $data, JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT );

		return (string) preg_replace_callback(
			'/"(?:[^"\\\\]|\\\\.)*"/',
			function ( $string ) {
				return str_replace( [ '[', ']' ], [ '\\u005B', '\\u005D' ], $string[0] );
			},
			$json
		);
	}
}
