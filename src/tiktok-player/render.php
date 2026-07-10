<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}
    $msfbp_class_name  = isset( $attributes['className'] ) ? $attributes['className'] : '';
    $msfbp_align       = isset( $attributes['align'] ) ? $attributes['align'] : '';
    $msfbp_id          = wp_unique_id( 'ttpTiktok-' );
    $msfbp_block_class = 'wp-block-ttp-tiktok-player ' . $msfbp_class_name . ' align' . $msfbp_align;

    $msfbp_videos    = get_transient('ttp_tiktok_videos');
    $msfbp_user_info = get_transient('ttp_tiktok_user_info');

    wp_enqueue_style('ttp-style');
    wp_enqueue_script('ttp-script');
?>

<div class='<?php echo esc_attr($msfbp_block_class); ?>' data-data="<?php echo esc_attr(wp_json_encode(['videos' => $msfbp_videos, 'user_info' => $msfbp_user_info])) ?>"  id='<?php echo esc_attr( $msfbp_id ) ?>' data-attributes='<?php echo esc_attr(wp_json_encode($attributes)); ?>'></div>