<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}
 
$msfbp_ifb_data  = json_decode( get_option( 'ifbData' ), true );
$msfbp_accounts  = $msfbp_ifb_data['iAccounts'] ?? [];

// Never expose API access tokens (or other secrets) in the public page source.
$msfbp_public_accounts = array_map( function ( $acc ) {
	if ( is_array( $acc ) ) {
		unset( $acc['access_token'], $acc['refresh_token'] );
	}
	return $acc;
}, is_array( $msfbp_accounts ) ? $msfbp_accounts : [] );

$msfbp_c_id = isset( $attributes['cId'] ) ? $attributes['cId'] : '';

?>
<div <?php echo wp_kses_post( get_block_wrapper_attributes() ); ?>
id='ifbInstagramFeed-<?php echo esc_attr( $msfbp_c_id ) ?>' data-attributes='<?php echo esc_attr( wp_json_encode( $attributes ) ); ?>' data-accounts='<?php echo esc_attr( wp_json_encode( $msfbp_public_accounts ) ); ?>'></div>