<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}
 
extract( $attributes );
$ifbData = json_decode( get_option( 'ifbData' ), true );
$accounts = $ifbData['iAccounts'] ?? [];

// Never expose API access tokens (or other secrets) in the public page source.
$public_accounts = array_map( function ( $acc ) {
	if ( is_array( $acc ) ) {
		unset( $acc['access_token'], $acc['refresh_token'] );
	}
	return $acc;
}, is_array( $accounts ) ? $accounts : [] );

$cId = isset( $cId ) ? $cId : '';

?>
<div <?php echo wp_kses_post( get_block_wrapper_attributes() ); ?>
id='ifbInstagramFeed-<?php echo esc_attr( $cId ) ?>' data-attributes='<?php echo esc_attr( wp_json_encode( $attributes ) ); ?>' data-accounts='<?php echo esc_attr( wp_json_encode( $public_accounts ) ); ?>'></div>