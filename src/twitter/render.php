<?php
    if ( ! defined( 'ABSPATH' ) ) exit;
    $msfbp_id = wp_unique_id( 'msfbp-twitter-' );

    // The page gets only the attributes the front end reads; Pro-only settings saved in the block stay in the post.
    $msfbp_attributes = array_intersect_key( $attributes, array_flip( [
		'align', 'userName', 'type', 'config', 'button', 'alignment', 'border', 'shadow',
    ] ) );

    // The English default text is shown in the site's language; any other text stays as typed.
    if ( 'This is a text' === ( $msfbp_attributes['button']['tweetText'] ?? '' ) ) {
        $msfbp_attributes['button']['tweetText'] = __( 'This is a text', 'my-social-feeds' );
    }

	?>
    <div
    <?php echo wp_kses_post( get_block_wrapper_attributes() ); ?>
        id="<?php echo esc_attr( $msfbp_id ); ?>"
         data-attributes='<?php echo esc_attr( msfbp_free_json_attribute( $msfbp_attributes ) ); ?>'></div>

 