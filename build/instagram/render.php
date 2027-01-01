<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// Each feed gets its own id, so two feeds on a page never share an id or each other's styles.
// The styles select #msfbp-instagram-<cId>.
$msfbp_c_id = (string) wp_unique_id();

// The block names a dashboard token by its id (1.0.11 and later); blocks saved before keep the token itself, which still works.
$msfbp_token = '';
if ( ! empty( $attributes['tokenId'] ) && is_string( $attributes['tokenId'] ) && class_exists( 'MSFBP_Instagram' ) ) {
	$msfbp_token = MSFBP_Instagram::tokenById( $attributes['tokenId'] );
} elseif ( isset( $attributes['accessToken'] ) && is_array( $attributes['accessToken'] ) && is_string( $attributes['accessToken'][0] ?? null ) ) {
	$msfbp_token = $attributes['accessToken'][0];
}

// The page gets only the attributes the front end reads; Pro-only settings saved in the block stay in the post.
$msfbp_public_attributes = array_intersect_key( $attributes, array_flip( [
	'cacheTime', 'cacheTimePeriod', 'itemVisible', 'isLink', 'isLinkNewTab',
	'isProfile', 'profileImg', 'profileInfo', 'isFollowBtn', 'isFollowBtnInFooter', 'isCaption', 'isLoadMore',
	'loadMore', 'columns', 'columnGap', 'rowGap', 'background', 'padding', 'border', 'followBtnColors',
	'followBtnHovColors', 'loadMoreBtnColors', 'loadMoreBtnHovColors', 'loadMoreBtnTypo', 'imgHoverEffect',
	'captionBG', 'captionStyle', 'captionTypo', 'captionColor',
] ) );
$msfbp_public_attributes['cId'] = $msfbp_c_id;

// The English default texts are shown in the site's language; any other text stays as typed.
if ( 'Follow On Instagram' === ( $msfbp_public_attributes['profileInfo']['followBtnText'] ?? '' ) ) {
	$msfbp_public_attributes['profileInfo']['followBtnText'] = __( 'Follow On Instagram', 'my-social-feeds' );
}
if ( 'Load More' === ( $msfbp_public_attributes['loadMore']['text'] ?? '' ) ) {
	$msfbp_public_attributes['loadMore']['text'] = __( 'Load More', 'my-social-feeds' );
}

// Accounts of the older Instagram Feed Block plugin: the feed needs only their user_id, never a token.
$msfbp_public_attributes['accounts'] = array_values( array_map( function ( $account ) {
	return [ 'user_id' => is_array( $account ) && is_scalar( $account['user_id'] ?? null ) ? preg_replace( '/\D/', '', (string) $account['user_id'] ) : '' ];
}, isset( $attributes['accounts'] ) && is_array( $attributes['accounts'] ) ? $attributes['accounts'] : [] ) );

// The token stays on the server: the page gets only an encrypted reference, which the feed request sends back.
$msfbp_public_attributes['accessToken'] = [ '' ];
$msfbp_public_attributes['tokenRef']    = class_exists( 'MSFBP_Instagram' ) && MSFBP_Instagram::canMintRef( $msfbp_token )
	? MSFBP_Instagram::encodeRef( $msfbp_token, MSFBP_Instagram::cacheSeconds( $attributes['cacheTime'] ?? 30, $attributes['cacheTimePeriod'] ?? 'minutes' ) )
	: '';

?>
<div <?php echo wp_kses_post( get_block_wrapper_attributes() ); ?>
id='msfbp-instagram-<?php echo esc_attr( $msfbp_c_id ); ?>' data-attributes='<?php echo esc_attr( msfbp_free_json_attribute( $msfbp_public_attributes ) ); ?>'></div>
