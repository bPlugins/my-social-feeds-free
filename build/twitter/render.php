<?php
    if ( ! defined( 'ABSPATH' ) ) exit;
    $msfbp_id = wp_unique_id( 'msfbp-twitter-' );

    // The page gets only the attributes the front end reads; Pro-only settings saved in the block stay in the post.
    $msfbp_attributes = array_intersect_key( $attributes, array_flip( [
		'align', 'userName', 'type', 'config', 'button', 'alignment', 'border', 'shadow',
    ] ) );

	?>
    <div
    <?php echo wp_kses_post( get_block_wrapper_attributes() ); ?>
        id="<?php echo esc_attr( $msfbp_id ); ?>"
         data-attributes='<?php echo esc_attr( wp_json_encode( $msfbp_attributes, JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT ) ); ?>'></div>

 