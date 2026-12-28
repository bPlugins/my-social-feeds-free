<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}
$msfbp_id = wp_unique_id( 'msfbp-pinterest-' );

// The page gets only the attributes the front end reads; Pro-only settings saved in the block stay in the post.
$msfbp_attributes = array_intersect_key( $attributes, array_flip( [
	'accountInfo', 'layout', 'columns', 'columnGap', 'rowGap', 'elements', 'fancyApps', 'pinCoverImage',
	'profileWrapper', 'image', 'name', 'about', 'countArea', 'button',
] ) );
$msfbp_account    = isset( $attributes['accountInfo'] ) && is_array( $attributes['accountInfo'] ) ? $attributes['accountInfo'] : [];
// Signs the block's board, so the feed request can only make Pinterest load and cache boards this site shows:
// only a block of a published post shown to a visitor is signed, never one rendered by a REST request or a preview.
$msfbp_signed = class_exists( 'MSFBP_Pinterest' ) && ! wp_is_serving_rest_request() && ! wp_is_json_request() && ! is_preview() && 'publish' === get_post_status( get_the_ID() );
$msfbp_attributes['boardSig'] = $msfbp_signed ? MSFBP_Pinterest::boardSig( $msfbp_account['userName'] ?? '', $msfbp_account['boardName'] ?? '' ) : '';
?>
<div <?php echo wp_kses_post( get_block_wrapper_attributes() ); ?> id='<?php echo esc_attr( $msfbp_id ); ?>' data-attributes='<?php echo esc_attr( wp_json_encode( $msfbp_attributes, JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT ) ); ?>'></div>