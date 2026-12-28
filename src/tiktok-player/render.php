<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}
    $msfbp_class_name  = isset( $attributes['className'] ) ? $attributes['className'] : '';
    // Only the alignments the editor offers become a class.
    $msfbp_align       = in_array( $attributes['align'] ?? '', [ 'wide', 'full', 'left', 'center', 'right' ], true ) ? $attributes['align'] : '';
    $msfbp_class_name  = is_string( $msfbp_class_name ) ? $msfbp_class_name : '';
    $msfbp_id          = wp_unique_id( 'msfbp-tiktok-' );
    $msfbp_block_class = implode( ' ', array_filter( [ 'wp-block-ttp-tiktok-player', trim( $msfbp_class_name ), $msfbp_align ? 'align' . $msfbp_align : '' ] ) );

    // The page gets only the attributes the front end reads; Pro-only settings saved in the block stay in the post.
    $msfbp_attributes = array_intersect_key( $attributes, array_flip( [
		'selectedAccountId', 'videosLists', 'isProfile', 'isVideos', 'isBtn', 'profilebgColor',
		'profileAlignment', 'profilePadding', 'displayNameColor', 'nameTypo', 'btnPadding', 'shareBtnTypo',
		'sharebtnColors', 'sharebtnHoverColors', 'countNumColor', 'TextColor', 'InfoTypo', 'videoCoverImage',
		'bioColor', 'bioTypo', 'isLike', 'isComment', 'isView', 'isProfileImg', 'isDisplayName', 'shareBtn',
		'isShareBtn', 'isFollowing', 'isFollowers', 'isTotalLike', 'isBio', 'layoutColors', 'loadMoreBtnColors',
		'loadMoreBtn', 'loadMoreBtnHoverColors', 'overlyColor', 'overlyIconColor', 'overlyIcon', 'btnTypo',
		'viewLoadBtnPadding', 'columns', 'columnGap', 'rowGap',
    ] ) );
    // Blocks saved before accounts could be chosen have no selectedAccountId: they show the first connected account.
    // Visitors cannot ask for the account list (admins only), so it is set here.
    if ( empty( $msfbp_attributes['selectedAccountId'] ) && class_exists( 'MSFBP_TikTok_API' ) ) {
        $msfbp_attributes['selectedAccountId'] = MSFBP_TikTok_API::first_account_id();
    }
    $msfbp_attributes['align'] = $msfbp_align;
?>

<div class='<?php echo esc_attr($msfbp_block_class); ?>' id='<?php echo esc_attr( $msfbp_id ) ?>' data-attributes='<?php echo esc_attr( wp_json_encode( $msfbp_attributes, JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT ) ); ?>'></div>
