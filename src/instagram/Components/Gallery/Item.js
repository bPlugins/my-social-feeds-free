import { addHashtagLinks, truncate } from '../../utils/functions';
import { carouselIcon, playIcon } from '../../utils/icons';
import { safeUrl } from '../../../utils/safe';

const CAPTION_LENGTH = 65;

// Classes for the saved effect and caption style values (the values themselves are not changed).
const EFFECT_CLASSES = { zoomIn: 'msfbp-zoom-in', zoomOut: 'msfbp-zoom-out', rotateIn: 'msfbp-rotate-in', rotateOut: 'msfbp-rotate-out', shine: 'msfbp-shine' };
const CAPTION_CLASSES = { overlayTop: 'msfbp-overlay-top', overlayCenter: 'msfbp-overlay-center', overlayBottom: 'msfbp-overlay-bottom', bottom: 'msfbp-caption-bottom' };

const Item = ({ attributes, feed }) => {
	const { isLink, isLinkNewTab, isCaption, imgHoverEffect, captionStyle } = attributes;
	const { id, media_type, media_url, thumbnail_url = '', caption, permalink } = feed;

	const LinkCheck = ({ children }) => isLink ? <a href={safeUrl(permalink)} target={isLinkNewTab ? '_blank' : '_self'} rel='noreferrer'>{children}</a> : children;

	const Image = () => <img src={'VIDEO' === media_type ? thumbnail_url : media_url} alt={caption} />

	const Caption = () => isCaption && <div className={`msfbp-caption ${CAPTION_CLASSES[captionStyle] || ''}`}>
		<p dangerouslySetInnerHTML={{ __html: addHashtagLinks(truncate(caption, CAPTION_LENGTH)) }} />
	</div>

	const Figure = () => <figure className={EFFECT_CLASSES[imgHoverEffect]}>
		<Image />

		{'IMAGE' !== media_type && <span className='msfbp-type-icon'>{'VIDEO' === media_type ? playIcon : carouselIcon}</span>}

		{captionStyle.includes('overlay') && <Caption />}
	</figure>

	return <div key={id} className='msfbp-gallery-item'>
		<LinkCheck>
			<Figure />

			{'bottom' === captionStyle && <Caption />}
		</LinkCheck>
	</div>;
}
export default Item;
