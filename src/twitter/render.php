<?php
    if ( ! defined( 'ABSPATH' ) ) exit;
    $msfbp_id = wp_unique_id( 'etfTwitterFeed-' );

	?>
    <div
    <?php echo wp_kses_post( get_block_wrapper_attributes() ); ?>
        id="<?php echo esc_attr( $msfbp_id ); ?>"
         data-attributes='<?php echo esc_attr( wp_json_encode( $attributes ) ); ?>'></div>

 