<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * [pinterest id="123"] of Feeds for Pinterest (b-pinterest-feed), which this plugin turns off.
 * Feeds stay in the kpp_pinterest posts, settings in the kp_pinterest_options meta.
 * Every feed shows as the grid: masonry, carousel and justified are My Social Feeds Pro layouts.
 * A feed saved with one of them keeps that setting in its meta; it is only not read here.
 */
class MSFBP_Legacy_Pinterest_Shortcode {

	const POST_TYPE = 'kpp_pinterest';
	const META_KEY  = 'kp_pinterest_options';
	const SETTINGS  = '_kp_pinterest_options';
	const SHORTCODE = 'pinterest';
	const HANDLE    = 'msfbp-legacy-pinterest';

	private $instance = 0;

	public function __construct() {
		add_action( 'init', [ $this, 'register_shortcode' ], 20 );
	}

	public function register_shortcode() {
		// Feeds for Pinterest or My Social Feeds Pro already shows these feeds.
		if ( shortcode_exists( self::SHORTCODE ) || class_exists( 'KP_Pinterest_FREE', false ) ) {
			return;
		}
		add_shortcode( self::SHORTCODE, [ $this, 'render' ] );
	}

	private function register_assets() {
		if ( wp_script_is( self::HANDLE, 'registered' ) ) {
			return;
		}
		$url = MSFBP_PUBLIC_URL . 'legacy/pinterest/';

		wp_register_style( self::HANDLE, $url . 'css/style.css', [], MSFBP_VERSION );
		wp_register_script( self::HANDLE, $url . 'js/feed.js', [], MSFBP_VERSION, true );
		wp_localize_script(
			self::HANDLE,
			'msfbpPinterestL10n',
			[
				'loadError' => __( 'This Pinterest board could not be loaded. Check the user name and the board name.', 'my-social-feeds' ),
				'empty'     => __( 'This Pinterest board has no pins yet.', 'my-social-feeds' ),
				'close'     => __( 'Close', 'my-social-feeds' ),
				'previous'  => __( 'Previous image', 'my-social-feeds' ),
				'next'      => __( 'Next image', 'my-social-feeds' ),
				'dialog'    => __( 'Image viewer', 'my-social-feeds' ),
			]
		);
	}

	public function render( $atts ) {
		$atts    = shortcode_atts( [ 'id' => 0 ], $atts, self::SHORTCODE );
		$post_id = absint( $atts['id'] );
		$post    = $post_id ? get_post( $post_id ) : null;

		if ( ! $post || self::POST_TYPE !== $post->post_type || 'publish' !== $post->post_status || '' !== $post->post_password ) {
			return '';
		}

		$feed = self::sanitize_feed( get_post_meta( $post_id, self::META_KEY, true ) );
		if ( '' === $feed['kp-pinterest-username'] || '' === $feed['kp-pinterest-boardName'] ) {
			return '';
		}

		$this->register_assets();
		wp_enqueue_style( self::HANDLE );
		wp_enqueue_script( self::HANDLE );

		++$this->instance;
		$element_id = 'msfbp-pinfeed-' . $post_id . '-' . $this->instance;

		$classes = [ 'msfbp-pinfeed-feed', 'msfbp-pinfeed-layout-default' ];
		if ( $feed['isOverly'] ) {
			$classes[] = 'msfbp-pinfeed-has-overlay';
		}
		if ( $feed['isTransform'] ) {
			$classes[] = 'msfbp-pinfeed-has-zoom';
		}

		return sprintf(
			'<div id="%1$s" class="%2$s" style="%3$s" data-msfbp-pinfeed="%4$s"><div class="msfbp-pinfeed-items"></div><p class="msfbp-pinfeed-message" role="status" hidden></p></div>',
			esc_attr( $element_id ),
			esc_attr( implode( ' ', $classes ) ),
			esc_attr( $this->style_properties( $feed ) ),
			esc_attr( wp_json_encode( $this->script_options( $feed ), JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT ) )
		);
	}

	// Every value comes from sanitize_feed(): whole numbers, listed keywords or hex colors.
	private function style_properties( $feed ) {
		$ratios = [
			'landscape'  => '56.25%',
			'horizontal' => '75%',
			'square'     => '100%',
			'vertical'   => '133.3333%',
			'potrait'    => '177.7778%',
		];
		$border = $feed['border'];

		$properties = [
			'--msfbp-pinfeed-columns'        => (int) $feed['column'],
			'--msfbp-pinfeed-columns-tablet' => (int) $feed['col_tablet'],
			'--msfbp-pinfeed-columns-mobile' => (int) $feed['col_mobile'],
			'--msfbp-pinfeed-row-gap'        => (int) $feed['bpinterest_row_gap'] . 'px',
			'--msfbp-pinfeed-column-gap'     => (int) $feed['bpinterest_col_gap'] . 'px',
			'--msfbp-pinfeed-ratio'          => $ratios[ $feed['ratio'] ],
			'--msfbp-pinfeed-overlay'        => $feed['overlyColor'],
			'--msfbp-pinfeed-border-width'   => sprintf( '%dpx %dpx %dpx %dpx', $border['top'], $border['right'], $border['bottom'], $border['left'] ),
			'--msfbp-pinfeed-border-style'   => $border['style'],
			'--msfbp-pinfeed-border-color'   => $border['color'],
			'--msfbp-pinfeed-radius'         => (int) $feed['borderRadius'] . 'px',
		];

		$css = '';
		foreach ( $properties as $name => $value ) {
			$css .= $name . ':' . $value . ';';
		}
		return $css;
	}

	// Options read by public/legacy/pinterest/js/feed.js.
	private function script_options( $feed ) {
		return [
			'user'  => $feed['kp-pinterest-username'],
			'board' => $feed['kp-pinterest-boardName'],
			'popup' => self::popup_enabled(),
		];
	}

	private static function choices() {
		return [
			'ratio'   => [ 'landscape', 'horizontal', 'square', 'vertical', 'potrait' ],
			'columns' => [ '1', '2', '3', '4', '5' ],
			'border'  => [ 'none', 'solid', 'dashed', 'dotted', 'double', 'inset', 'outset', 'groove', 'ridge' ],
		];
	}

	private static function fields() {
		return [
			'kp-pinterest-username'       => [ 'type' => 'slug', 'default' => '' ],
			'kp-pinterest-boardName'      => [ 'type' => 'slug', 'default' => '' ],
			'column'                      => [ 'type' => 'choice', 'choices' => 'columns', 'default' => '4' ],
			'col_tablet'                  => [ 'type' => 'choice', 'choices' => 'columns', 'default' => '2' ],
			'col_mobile'                  => [ 'type' => 'choice', 'choices' => 'columns', 'default' => '1' ],
			'bpinterest_row_gap'          => [ 'type' => 'int', 'min' => 0, 'max' => 200, 'default' => 5 ],
			'bpinterest_col_gap'          => [ 'type' => 'int', 'min' => 0, 'max' => 200, 'default' => 5 ],
			'ratio'                       => [ 'type' => 'choice', 'choices' => 'ratio', 'default' => 'square' ],
			'isOverly'                    => [ 'type' => 'switch', 'default' => '' ],
			'overlyColor'                 => [ 'type' => 'color', 'default' => '#00000038' ],
			'isTransform'                 => [ 'type' => 'switch', 'default' => '' ],
			'border'                      => [
				'type'    => 'border',
				'default' => [
					'top'    => 0,
					'right'  => 0,
					'bottom' => 0,
					'left'   => 0,
					'style'  => 'dashed',
					'color'  => '#1e73be',
				],
			],
			'borderRadius'                => [ 'type' => 'int', 'min' => 0, 'max' => 500, 'default' => 5 ],
		];
	}

	// Unknown keys are dropped; missing or invalid values fall back to their defaults.
	public static function sanitize_feed( $raw ) {
		$raw     = is_array( $raw ) ? $raw : [];
		$choices = self::choices();
		$clean   = [];

		foreach ( self::fields() as $key => $field ) {
			$value   = isset( $raw[ $key ] ) ? $raw[ $key ] : null;
			$default = $field['default'];

			switch ( $field['type'] ) {
				case 'slug':
					$clean[ $key ] = null === $value ? $default : self::sanitize_slug( $value );
					break;

				case 'choice':
					$value         = is_scalar( $value ) ? (string) $value : '';
					$clean[ $key ] = in_array( $value, $choices[ $field['choices'] ], true ) ? $value : $default;
					break;

				case 'switch':
					$clean[ $key ] = null === $value ? $default : ( self::is_on( $value ) ? '1' : '' );
					break;

				case 'int':
					$clean[ $key ] = self::sanitize_int( $value, $field['min'], $field['max'], $default );
					break;

				case 'color':
					$clean[ $key ] = self::sanitize_color( $value, $default );
					break;

				case 'border':
					$value  = is_array( $value ) ? $value : [];
					$border = [];
					foreach ( [ 'top', 'right', 'bottom', 'left' ] as $side ) {
						$border[ $side ] = self::sanitize_int( isset( $value[ $side ] ) ? $value[ $side ] : null, 0, 50, $default[ $side ] );
					}
					$style           = isset( $value['style'] ) && is_scalar( $value['style'] ) ? (string) $value['style'] : '';
					$border['style'] = in_array( $style, $choices['border'], true ) ? $style : $default['style'];
					$border['color'] = self::sanitize_color( isset( $value['color'] ) ? $value['color'] : null, $default['color'] );
					$clean[ $key ]   = $border;
					break;
			}
		}

		return $clean;
	}

	private static function popup_enabled() {
		$settings = get_option( self::SETTINGS, null );
		if ( ! is_array( $settings ) || ! array_key_exists( 'kp-pinterest-allow-popup', $settings ) ) {
			return true;
		}
		return self::is_on( $settings['kp-pinterest-allow-popup'] );
	}

	// Pinterest user names and board slugs only use letters, digits, "-", "_" and ".".
	private static function sanitize_slug( $value ) {
		if ( ! is_scalar( $value ) ) {
			return '';
		}
		$value = trim( sanitize_text_field( (string) $value ) );
		$value = preg_replace( '/[^A-Za-z0-9_.\-]/', '', $value );
		return substr( (string) $value, 0, 100 );
	}

	private static function sanitize_int( $value, $min, $max, $default ) {
		if ( ! is_numeric( $value ) ) {
			return (int) $default;
		}
		return max( $min, min( $max, (int) $value ) );
	}

	// Hex color, or rgb()/rgba() as older versions could store it.
	private static function sanitize_color( $value, $default ) {
		if ( ! is_string( $value ) ) {
			return $default;
		}
		$value = strtolower( trim( $value ) );
		if ( preg_match( '/^#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/', $value ) ) {
			return $value;
		}
		if ( preg_match( '/^rgba?\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*(?:,\s*(0|1|0?\.\d+)\s*)?\)$/', $value, $m ) ) {
			if ( $m[1] <= 255 && $m[2] <= 255 && $m[3] <= 255 ) {
				$alpha = isset( $m[4] ) ? (float) $m[4] : 1;
				return sprintf( '#%02x%02x%02x%02x', $m[1], $m[2], $m[3], (int) round( $alpha * 255 ) );
			}
		}
		return $default;
	}

	private static function is_on( $value ) {
		return true === $value || 1 === $value || '1' === $value || 'on' === $value || 'true' === $value;
	}
}
new MSFBP_Legacy_Pinterest_Shortcode();
