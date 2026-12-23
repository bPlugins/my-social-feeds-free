<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}
    $msfbp_class_name  = isset( $attributes['className'] ) ? $attributes['className'] : '';
    $msfbp_align       = isset( $attributes['align'] ) ? $attributes['align'] : '';
    $msfbp_id          = wp_unique_id( 'ttpTiktok-' );
    $msfbp_block_class = trim( 'wp-block-ttp-tiktok-player ' . $msfbp_class_name . ( $msfbp_align ? ' align' . $msfbp_align : '' ) );

    // Blocks saved before accounts could be chosen have no selectedAccountId: they show the first connected account.
    // Visitors cannot ask for the account list (admins only), so it is set here.
    $msfbp_attributes = $attributes;
    if ( empty( $msfbp_attributes['selectedAccountId'] ) && class_exists( 'MSFBP_TikTok_API' ) ) {
        $msfbp_attributes['selectedAccountId'] = MSFBP_TikTok_API::first_account_id();
    }
?>

<div class='<?php echo esc_attr($msfbp_block_class); ?>' id='<?php echo esc_attr( $msfbp_id ) ?>' data-attributes='<?php echo esc_attr(wp_json_encode($msfbp_attributes)); ?>'></div>
