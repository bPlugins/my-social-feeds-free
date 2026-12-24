import { __ } from '@wordpress/i18n';

// The player loads only while its popup item is shown (see LAZY_FRAME in utils/lightbox.js).
const EmbedVideo = ({ id }) => {
    return <div className="msfbp-feed-pop-up msfbp-feed-iframe">
        <iframe data-msfbp-src={`https://www.tiktok.com/embed/v2/${encodeURIComponent(id)}?lang=en-US&referrer=localhost&embedFrom=oembed`} title={__('TikTok video', 'my-social-feeds')} />
    </div>
}
export default EmbedVideo;
