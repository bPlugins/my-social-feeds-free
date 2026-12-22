<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}
$msfbp_id = wp_unique_id( 'b-pinterest-feed-' );

// Signs the block's board, so the feed request can only make Pinterest load boards this site shows.
$msfbp_attributes = $attributes;
$msfbp_account    = isset( $attributes['accountInfo'] ) && is_array( $attributes['accountInfo'] ) ? $attributes['accountInfo'] : [];
$msfbp_attributes['boardSig'] = class_exists( 'MSFBP_Pinterest' ) ? MSFBP_Pinterest::boardSig( $msfbp_account['userName'] ?? '', $msfbp_account['boardName'] ?? '' ) : '';
?>
<div <?php echo wp_kses_post( get_block_wrapper_attributes() ); ?> id='<?php echo esc_attr( $msfbp_id ); ?>' data-attributes='<?php echo esc_attr( wp_json_encode( $msfbp_attributes ) ); ?>'></div>