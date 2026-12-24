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

// The block's access token stays on the server: the page gets only a reference, which the feed request sends back.
$msfbp_token = isset( $attributes['accessToken'] ) && is_array( $attributes['accessToken'] ) ? ( $attributes['accessToken'][0] ?? '' ) : '';

// The page gets only the attributes the front end reads; Pro-only settings saved in the block stay in the post.
$msfbp_public_attributes                = array_intersect_key( $attributes, array_flip( [
	'cId', 'accounts', 'accessToken', 'cacheTime', 'cacheTimePeriod', 'itemVisible', 'isLink', 'isLinkNewTab',
	'isProfile', 'profileImg', 'profileInfo', 'isFollowBtn', 'isFollowBtnInFooter', 'isCaption', 'isLoadMore',
	'loadMore', 'columns', 'columnGap', 'rowGap', 'background', 'padding', 'border', 'followBtnColors',
	'followBtnHovColors', 'loadMoreBtnColors', 'loadMoreBtnHovColors', 'loadMoreBtnTypo', 'imgHoverEffect',
	'captionBG', 'captionStyle', 'captionTypo', 'captionColor',
] ) );
$msfbp_public_attributes['accessToken'] = [ '' ];
$msfbp_public_attributes['tokenRef']    = is_string( $msfbp_token ) && '' !== $msfbp_token && class_exists( 'MSFBP_Instagram' )
	? MSFBP_Instagram::encodeRef( $msfbp_token, MSFBP_Instagram::cacheSeconds( $attributes['cacheTime'] ?? 30, $attributes['cacheTimePeriod'] ?? 'minutes' ) )
	: '';

?>
<div <?php echo wp_kses_post( get_block_wrapper_attributes() ); ?>
id='msfbp-instagram-<?php echo esc_attr( $msfbp_c_id ) ?>' data-attributes='<?php echo esc_attr( wp_json_encode( $msfbp_public_attributes ) ); ?>' data-accounts='<?php echo esc_attr( wp_json_encode( $msfbp_public_accounts ) ); ?>'></div>