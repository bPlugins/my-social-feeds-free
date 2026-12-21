<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * [etf id], [timeline] and [follow_button] of Easy Twitter Feeds, which this plugin turns off.
 * [etf id] feeds stay in the easy-twitter-feeds posts and are drawn by this plugin's etf/twitter-feed block.
 */
class MSFBP_Legacy_Twitter_Shortcodes {

	const POST_TYPE = 'easy-twitter-feeds';
	const SCRIPT    = 'msfbp-twitter-widgets';

	public function __construct() {
		add_action( 'init', [ $this, 'register_shortcodes' ], 20 );
	}

	public function register_shortcodes() {
		$shortcodes = [
			'etf'           => 'feed',
			'timeline'      => 'timeline',
			'follow_button' => 'follow_button',
		];
		foreach ( $shortcodes as $tag => $method ) {
			// Easy Twitter Feeds, or another plugin, already handles this shortcode.
			if ( ! shortcode_exists( $tag ) ) {
				add_shortcode( $tag, [ $this, $method ] );
			}
		}
	}

	public function feed( $atts ) {
		$atts    = shortcode_atts( [ 'id' => 0 ], $atts, 'etf' );
		$post_id = absint( $atts['id'] );
		$post    = $post_id ? get_post( $post_id ) : null;

		if ( ! $post || self::POST_TYPE !== $post->post_type || 'publish' !== $post->post_status || post_password_required( $post ) ) {
			return '';
		}

		foreach ( parse_blocks( $post->post_content ) as $block ) {
			if ( 'etf/twitter-feed' === $block['blockName'] ) {
				return render_block( $block ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- the block escapes its own output.
			}
		}
		return '';
	}

	public function timeline( $atts ) {
		$a = shortcode_atts(
			[
				'username' => '',
				'width'    => '',
				'height'   => '',
				'theme'    => 'dark',
				'title'    => '',
				'lang'     => '',
				'chrome'   => '',
			],
			$atts,
			'timeline'
		);
		$username = self::username( $a['username'] );
		if ( '' === $username ) {
			return self::missing_username();
		}
		$this->enqueue_widgets();

		return sprintf(
			'<div><a class="twitter-timeline" data-width="%1$s" data-lang="%2$s" data-chrome="%3$s" data-height="%4$s" data-theme="%5$s" href="%6$s" rel="nofollow">%7$s %8$s</a></div>',
			esc_attr( $a['width'] ),
			esc_attr( $a['lang'] ),
			esc_attr( $a['chrome'] ),
			esc_attr( $a['height'] ),
			esc_attr( $a['theme'] ),
			esc_url( 'https://twitter.com/' . rawurlencode( $username ) ),
			esc_html( $a['title'] ),
			esc_html( $username )
		);
	}

	public function follow_button( $atts ) {
		$a = shortcode_atts(
			[
				'username' => '',
				'size'     => '',
				'count'    => '',
			],
			$atts,
			'follow_button'
		);
		$username = self::username( $a['username'] );
		if ( '' === $username ) {
			return self::missing_username();
		}
		$this->enqueue_widgets();

		return sprintf(
			'<div><a href="%1$s" class="twitter-follow-button" data-size="%2$s" data-show-count="%3$s">%4$s</a></div>',
			esc_url( 'https://twitter.com/' . rawurlencode( $username ) ),
			esc_attr( $a['size'] ),
			esc_attr( $a['count'] ),
			/* translators: %s: X (Twitter) user name. */
			esc_html( sprintf( __( 'Follow @%s', 'my-social-feeds' ), $username ) )
		);
	}

	private static function username( $value ) {
		return is_scalar( $value ) ? ltrim( trim( (string) $value ), '@' ) : '';
	}

	private static function missing_username() {
		return '<div><h2>' . esc_html__( 'You must enter your Twitter handle in the username attribute of the shortcode.', 'my-social-feeds' ) . '</h2></div>';
	}

	// X's own widget script turns the links above into the timeline and the button.
	private function enqueue_widgets() {
		if ( ! wp_script_is( self::SCRIPT, 'registered' ) ) {
			wp_register_script(
				self::SCRIPT,
				'https://platform.twitter.com/widgets.js',
				[],
				null, // phpcs:ignore WordPress.WP.EnqueuedResourceParameters.MissingVersion -- external script, versionless by design.
				[ 'in_footer' => true, 'strategy' => 'async' ]
			);
		}
		wp_enqueue_script( self::SCRIPT );
	}
}
new MSFBP_Legacy_Twitter_Shortcodes();
