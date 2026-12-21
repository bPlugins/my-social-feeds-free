import { useState, useEffect } from 'react';
import iconSvg from './icon.svg';
import './BFCMBanner.scss';

/**
 * BFCM 2026 Banner Component for My Social Feeds
 * Follows Design #5: Dual-Tone Asymmetric Ribbon with Feature Badges.
 */
const BFCMBanner = ({ bfcm, isPremium }) => {
    const [isDismissed, setIsDismissed] = useState(false);

    useEffect(() => {
        if (localStorage.getItem('msfbp_bfcm_2026_dismissed')) {
            setIsDismissed(true);
        }
    }, []);

    // Ends with the sale page (MSFBP_Deal)
    const isExpired = !bfcm?.endTime || Date.now() > bfcm.endTime;

    // Do not show if expired, dismissed, or already premium
    if (isExpired || isDismissed || isPremium || (bfcm && bfcm.show === false)) {
        return null;
    }

    const pricingUrl = bfcm?.pricingUrl || 'https://bplugins.com/products/my-social-feeds/pricing/?utm_source=plugin_dashboard&utm_medium=bfcm_banner&utm_campaign=bfcm2026';

    const handleDismiss = () => {
        setIsDismissed(true);
        localStorage.setItem('msfbp_bfcm_2026_dismissed', '1');

        if (bfcm?.ajaxUrl && bfcm?.nonce && window.jQuery) {
            window.jQuery.post(bfcm.ajaxUrl, {
                action: 'msfbp_dismiss_bfcm_notice',
                nonce: bfcm.nonce
            });
        }
    };

    return (
        <div className='msfbpBfcmBanner'>
            {/* Left Dual-Tone Ribbon */}
            <div className='msfbpBfcmRibbon'>
                <div className='msfbpBfcmRibbonIconWrap'>
                    <img src={iconSvg} alt='My Social Feeds' className='msfbpBfcmRibbonIcon' />
                </div>
                <span className='msfbpBfcmRibbonTitle'>SOCIAL FEEDS</span>
            </div>

            {/* Main Content Area */}
            <div className='msfbpBfcmContent'>
                <div className='msfbpBfcmHeaderRow'>
                    <h3 className='msfbpBfcmTitle'>{`My Social Feeds' Biggest Black Friday Sale is Live – Save ${bfcm?.offText || '45%'}!`}</h3>
                </div>

                <p className='msfbpBfcmDesc'>
                    The biggest deal of the year just arrived early! This is your once-a-year opportunity to upgrade to My Social Feeds Pro at an exclusive price. Unlock multi-platform social aggregation, Instagram & TikTok popups, masonry layouts, and everything you need to display your social media feeds!
                </p>

                <div className='msfbpBfcmFeaturesRow'>
                    <span className='msfbpBfcmFeatureItem'>
                        <span className='msfbpBfcmCheckmark'>✓</span> Instagram & TikTok Feeds
                    </span>
                    <span className='msfbpBfcmFeatureItem'>
                        <span className='msfbpBfcmCheckmark'>✓</span> Multi-Account Aggregation
                    </span>
                    <span className='msfbpBfcmFeatureItem'>
                        <span className='msfbpBfcmCheckmark'>✓</span> Carousel & Masonry Layouts
                    </span>
                    <span className='msfbpBfcmFeatureItem'>
                        <span className='msfbpBfcmCheckmark'>✓</span> Popup Lightbox Support
                    </span>
                </div>
            </div>

            {/* Right Action CTA */}
            <div className='msfbpBfcmAction'>
                <button
                    type='button'
                    className='msfbpBfcmCloseBtn'
                    onClick={handleDismiss}
                    aria-label='Dismiss banner'
                    title='Dismiss'
                >
                    &times;
                </button>
                <a
                    href={pricingUrl}
                    className='msfbpBfcmCtaBtn'
                >
                    Unlock PRO Features &rarr;
                </a>
            </div>
        </div>
    );
};

export default BFCMBanner;

