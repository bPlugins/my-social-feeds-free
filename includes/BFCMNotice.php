<?php
/**
 * BFCM 2026 Banner & Admin Notice for My Social Feeds
 *
 * Handles the Black Friday / Cyber Monday 2026 promotion banner and notice.
 *
 * @package MySocialFeeds
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

if ( ! class_exists( 'MSFBP_BFCM_Notice' ) ) {
    class MSFBP_BFCM_Notice {

        private static $instance = null;

        public static function get_instance() {
            if ( null === self::$instance ) {
                self::$instance = new self();
            }
            return self::$instance;
        }

        public function __construct() {
            add_action( 'all_admin_notices', [ $this, 'render_all_social_feeds_banner' ] );
            add_action( 'wp_ajax_msfbp_dismiss_bfcm_notice', [ $this, 'ajax_dismiss' ] );
        }

        /**
         * Check if promotion is currently active and not dismissed.
         */
        public function is_active() {
            if ( ! MSFBP_Deal::isActive() ) {
                return false;
            }

            if ( get_user_meta( get_current_user_id(), 'msfbp_bfcm_2026_dismissed', true ) ) {
                return false;
            }

            return true;
        }

        /**
         * AJAX handler to persist dismissal for the user.
         */
        public function ajax_dismiss() {
            check_ajax_referer( 'msfbp_bfcm_dismiss_nonce', 'nonce' );

            if ( ! current_user_can( 'read' ) ) {
                wp_send_json_error( [ 'message' => 'Unauthorized' ] );
            }

            update_user_meta( get_current_user_id(), 'msfbp_bfcm_2026_dismissed', 1 );
            wp_send_json_success();
        }

        /**
         * Render the BFCM banner on the All Social Feeds list page (edit.php?post_type=msfbp).
         */
        public function render_all_social_feeds_banner() {
            global $pagenow;

            if ( 'edit.php' !== $pagenow || ! isset( $_GET['post_type'] ) || 'msfbp' !== $_GET['post_type'] || isset( $_GET['page'] ) ) {
                return;
            }

            $screen = get_current_screen();
            if ( $screen && 'edit-msfbp' !== $screen->id ) {
                return;
            }

            if ( ! $this->is_active() ) {
                return;
            }

            $nonce       = wp_create_nonce( 'msfbp_bfcm_dismiss_nonce' );
            ?>
            <div id="msfbpBfcmBannerWrap" style="display:none;">
                <style>
                    /* ===== BFCM Banner: Full-width with 20px right gap ===== */
                    #msfbpBfcmBannerWrap {
                        display: none;
                        width: 100%;
                        box-sizing: border-box;
                        padding-right: 20px;
                        margin: 0;
                        clear: both;
                    }
                    #msfbpBfcmBannerWrap .msfbpBfcmBanner {
                        display: flex;
                        align-items: stretch;
                        background: #ffffff;
                        border: 1px solid #d1e1fb;
                        border-left: none;
                        border-radius: 0;
                        box-shadow: 0 2px 12px rgba(20, 110, 245, 0.08);
                        margin: 0;
                        width: 100%;
                        overflow: hidden;
                        position: relative;
                        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", sans-serif;
                        box-sizing: border-box;
                    }
                    #msfbpBfcmBannerWrap .msfbpBfcmBanner * {
                        box-sizing: border-box;
                    }
                    #msfbpBfcmBannerWrap .msfbpBfcmRibbon {
                        background: linear-gradient(135deg, #EEF4FF 0%, #E3EDFE 50%, #D8E6FD 100%);
                        border-right: 1px solid #d1e1fb;
                        padding: 12px 18px;
                        display: flex;
                        flex-direction: column;
                        align-items: center;
                        justify-content: center;
                        min-width: 140px;
                        flex-shrink: 0;
                    }
                    #msfbpBfcmBannerWrap .msfbpBfcmRibbonIconWrap {
                        width: 44px;
                        height: 44px;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                    }
                    #msfbpBfcmBannerWrap .msfbpBfcmRibbonIcon,
                    #msfbpBfcmBannerWrap .msfbpBfcmRibbonIconWrap svg {
                        width: 100%;
                        height: 100%;
                        display: block;
                        object-fit: contain;
                        filter: drop-shadow(0 4px 10px rgba(20, 110, 245, 0.25));
                    }
                    #msfbpBfcmBannerWrap .msfbpBfcmRibbonTitle {
                        color: #001737;
                        font-size: 10px;
                        font-weight: 800;
                        letter-spacing: 0.8px;
                        margin-top: 6px;
                        text-transform: uppercase;
                        text-align: center;
                        line-height: 1.2;
                    }
                    #msfbpBfcmBannerWrap .msfbpBfcmContent {
                        flex: 1;
                        padding: 12px 20px;
                        display: flex;
                        flex-direction: column;
                        justify-content: center;
                        gap: 6px;
                    }
                    #msfbpBfcmBannerWrap .msfbpBfcmHeaderRow {
                        display: flex;
                        align-items: center;
                        gap: 10px;
                        flex-wrap: wrap;
                    }
                    #msfbpBfcmBannerWrap .msfbpBfcmTitle {
                        margin: 0;
                        font-size: 15px;
                        font-weight: 700;
                        color: #070127;
                        line-height: 1.3;
                    }
                    #msfbpBfcmBannerWrap .msfbpBfcmDesc {
                        margin: 3px 0 8px 0;
                        font-size: 12px;
                        line-height: 1.5;
                        color: #4b5563;
                        max-width: 950px;
                    }
                    #msfbpBfcmBannerWrap .msfbpBfcmFeaturesRow {
                        display: flex;
                        align-items: center;
                        flex-wrap: wrap;
                        gap: 16px;
                    }
                    #msfbpBfcmBannerWrap .msfbpBfcmFeatureItem {
                        display: inline-flex;
                        align-items: center;
                        gap: 5px;
                        font-size: 12px;
                        color: #4b5563;
                        font-weight: 500;
                    }
                    #msfbpBfcmBannerWrap .msfbpBfcmCheckmark {
                        color: #070127;
                        font-weight: 700;
                        font-size: 12px;
                    }
                    #msfbpBfcmBannerWrap .msfbpBfcmAction {
                        display: flex;
                        align-items: center;
                        padding-right: 22px;
                        padding-left: 10px;
                        position: relative;
                        flex-shrink: 0;
                    }
                    #msfbpBfcmBannerWrap .msfbpBfcmCloseBtn {
                        position: absolute;
                        top: 8px;
                        right: 10px;
                        background: transparent;
                        border: none;
                        cursor: pointer;
                        color: #0b81ee;
                        font-size: 18px;
                        line-height: 1;
                        padding: 2px 6px;
                        border-radius: 4px;
                        transition: color 0.15s ease, background 0.15s ease;
                    }
                    #msfbpBfcmBannerWrap .msfbpBfcmCloseBtn:hover {
                        color: #0860b3;
                        background: rgba(11, 129, 238, 0.1);
                    }
                    #msfbpBfcmBannerWrap .msfbpBfcmCtaBtn {
                        margin-right: 20px;
                        background: #e3edfe;
                        color: #0b81ee !important;
                        text-decoration: none !important;
                        font-size: 13px;
                        font-weight: 600;
                        padding: 9px 18px;
                        border-radius: 6px;
                        display: inline-flex;
                        align-items: center;
                        gap: 6px;
                        transition: all 0.2s ease;
                        box-shadow: none !important;
                        border: 1px solid rgba(11, 129, 238, 0.25);
                        white-space: nowrap;
                    }
                    #msfbpBfcmBannerWrap .msfbpBfcmCtaBtn:hover {
                        background: #d2e3fc;
                        color: #0860b3 !important;
                        transform: translateY(-1px);
                    }
                    @media (max-width: 900px) {
                        #msfbpBfcmBannerWrap { padding-right: 12px; }
                        #msfbpBfcmBannerWrap .msfbpBfcmBanner { flex-direction: column; border-left: 1px solid #d1e1fb; }
                        #msfbpBfcmBannerWrap .msfbpBfcmRibbon { width: 100%; flex-direction: row; gap: 12px; padding: 8px 16px; border-right: none; border-bottom: 1px solid #d1e1fb; }
                        #msfbpBfcmBannerWrap .msfbpBfcmContent { padding: 12px 16px; }
                        #msfbpBfcmBannerWrap .msfbpBfcmAction { padding: 0 16px 12px; justify-content: flex-start; }
                        #msfbpBfcmBannerWrap .msfbpBfcmCloseBtn { top: 8px; right: 8px; }
                    }
                </style>
                <div class="msfbpBfcmBanner">
                    <div class="msfbpBfcmRibbon">
                        <div class="msfbpBfcmRibbonIconWrap">
                            <?php echo $this->get_logo_svg(); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
                        </div>
                        <span class="msfbpBfcmRibbonTitle">SOCIAL FEEDS</span>
                    </div>

                    <div class="msfbpBfcmContent">
                        <div class="msfbpBfcmHeaderRow">
                            <h3 class="msfbpBfcmTitle"><?php echo esc_html( sprintf(
                                /* translators: %s: The discount, e.g. "45%" or "up to 60%". */
                                __( "My Social Feeds' Biggest Black Friday Sale is Live – Save %s!", 'my-social-feeds' ),
                                MSFBP_Deal::offText()
                            ) ); ?></h3>
                        </div>

                        <p class="msfbpBfcmDesc"><?php esc_html_e( 'The biggest deal of the year just arrived early! This is your once-a-year opportunity to upgrade to My Social Feeds Pro at an exclusive price. Unlock multi-platform social aggregation, Instagram & TikTok popups, masonry layouts, and everything you need to display your social media feeds!', 'my-social-feeds' ); ?></p>

                        <div class="msfbpBfcmFeaturesRow">
                            <span class="msfbpBfcmFeatureItem"><span class="msfbpBfcmCheckmark">✓</span> <?php esc_html_e( 'Instagram & TikTok Feeds', 'my-social-feeds' ); ?></span>
                            <span class="msfbpBfcmFeatureItem"><span class="msfbpBfcmCheckmark">✓</span> <?php esc_html_e( 'Multi-Account Aggregation', 'my-social-feeds' ); ?></span>
                            <span class="msfbpBfcmFeatureItem"><span class="msfbpBfcmCheckmark">✓</span> <?php esc_html_e( 'Carousel & Masonry Layouts', 'my-social-feeds' ); ?></span>
                            <span class="msfbpBfcmFeatureItem"><span class="msfbpBfcmCheckmark">✓</span> <?php esc_html_e( 'Popup Lightbox Support', 'my-social-feeds' ); ?></span>
                        </div>
                    </div>

                    <div class="msfbpBfcmAction">
                        <button type="button" class="msfbpBfcmCloseBtn" id="msfbpBfcmCloseBtn" aria-label="Dismiss banner" title="Dismiss">&times;</button>
                        <a href="<?php echo esc_url( MSFBP_Deal::url() ); ?>" class="msfbpBfcmCtaBtn">
                            <?php esc_html_e( 'Unlock PRO Features →', 'my-social-feeds' ); ?>
                        </a>
                    </div>
                </div>
            </div>
            <script>
            (function($) {
                $(document).ready(function() {
                    if (localStorage.getItem('msfbp_bfcm_2026_dismissed')) {
                        return;
                    }

                    $('#msfbpBfcmBannerWrap').show();

                    $('#msfbpBfcmCloseBtn').on('click', function(e) {
                        e.preventDefault();
                        $('#msfbpBfcmBannerWrap').slideUp(200, function() {
                            $(this).remove();
                        });

                        localStorage.setItem('msfbp_bfcm_2026_dismissed', '1');

                        $.post('<?php echo esc_url( admin_url( 'admin-ajax.php' ) ); ?>', {
                            action: 'msfbp_dismiss_bfcm_notice',
                            nonce: '<?php echo esc_js( $nonce ); ?>'
                        });
                    });
                });
            })(jQuery);
            </script>
            <?php
        }

        /**
         * Return inlined official SVG logo of My Social Feeds.
         */
        private function get_logo_svg() {
            return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="44" height="44" role="img" aria-label="My Social Feeds">
  <defs>
    <linearGradient id="msf-p-tile" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#146ef5"/><stop offset="1" stop-color="#1b2e4b"/></linearGradient>
    <linearGradient id="msf-p-av" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3b8bff"/><stop offset="1" stop-color="#146ef5"/></linearGradient>
    <radialGradient id="msf-p-glow" cx="0.5" cy="0.44" r="0.5"><stop offset="0" stop-color="#4f95ff" stop-opacity="0.55"/><stop offset="1" stop-color="#4f95ff" stop-opacity="0"/></radialGradient>
    <clipPath id="msf-p-tileclip"><rect x="0" y="0" width="256" height="256" rx="56"/></clipPath>
    <clipPath id="msf-p-mediaclip"><rect x="72" y="100" width="112" height="64" rx="12"/></clipPath>
  </defs>
  <g clip-path="url(#msf-p-tileclip)">
    <rect x="0" y="0" width="256" height="256" fill="url(#msf-p-tile)"/>
    <ellipse cx="128" cy="120" rx="120" ry="110" fill="url(#msf-p-glow)"/>
    <g>
      <rect x="54" y="46" width="148" height="168" rx="22" fill="#ffffff"/>
      <circle cx="80" cy="76" r="13" fill="url(#msf-p-av)"/>
      <rect x="100" y="68" width="58" height="9" rx="4.5" fill="#1b2e4b"/>
      <rect x="100" y="83" width="38" height="7" rx="3.5" fill="#c3ccdb"/>
      <g clip-path="url(#msf-p-mediaclip)">
        <rect x="72" y="100" width="112" height="64" fill="#146ef5"/>
        <circle cx="150" cy="118" r="7" fill="#ffffff" opacity="0.9"/>
        <path d="M84 158 L108 128 L124 148 L136 136 L172 158 Z" fill="#ffffff" opacity="0.92"/>
      </g>
      <circle cx="118" cy="176" r="3.4" fill="#146ef5"/>
      <circle cx="128" cy="176" r="3.4" fill="#146ef5"/>
      <circle cx="138" cy="176" r="3.4" fill="#146ef5"/>
      <path d="M74 190 C74 186 78 184 81 187 C82 188 82 188 83 189 C84 188 84 188 85 187 C88 184 92 186 92 190 C92 194 83 199 83 199 C83 199 74 194 74 190 Z" fill="#146ef5"/>
      <rect x="100" y="190" width="34" height="7" rx="3.5" fill="#e3e8f0"/>
      <rect x="72" y="204" width="112" height="6" rx="3" fill="#146ef5"/>
    </g>
  </g>
</svg>';
        }
    }

    MSFBP_BFCM_Notice::get_instance();
}

