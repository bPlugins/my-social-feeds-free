import { addHashtagLinks, truncate } from '../../utils/functions';
import { carouselIcon, playIcon } from '../../utils/icons';

const CAPTION_LENGTH = 65;

const Item = ({ attributes, feed, index }) => {
	const { isLink, isLinkNewTab, isCaption, imgHoverEffect, captionStyle } = attributes;
	const { id, media_type, media_url, thumbnail_url = '', caption, permalink } = feed;

	const LinkCheck = ({ children }) => isLink ? <a href={permalink} target={isLinkNewTab ? '_blank' : '_self'} rel='noreferrer'>{children}</a> : children;

	const Image = () => <img src={'VIDEO' === media_type ? thumbnail_url : media_url} alt={caption} />

	const Caption = () => isCaption && <div className={`caption ${captionStyle}`}>
		<p dangerouslySetInnerHTML={{ __html: addHashtagLinks(truncate(caption, CAPTION_LENGTH)) }} />
	</div>

	const Figure = () => <figure className={imgHoverEffect}>
		<Image />

		{'IMAGE' !== media_type && <span className='typeIcon'>{'VIDEO' === media_type ? playIcon : carouselIcon}</span>}

		{captionStyle.includes('overlay') && <Caption />}
	</figure>

	return <div key={id} className='galleryItem' id={`galleryItem-${index}`}>
		<LinkCheck>
			<Figure />

			{'bottom' === captionStyle && <Caption />}
		</LinkCheck>
	</div>;
}
export default Item;
