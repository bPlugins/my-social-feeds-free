import { __ } from '@wordpress/i18n';

// Lightbox of the feeds: Peekbox (window.Peekbox, script handle `peekbox`).
// Own attribute and class, so other plugins' Peekbox galleries and styles never mix with ours.
export const LIGHTBOX_ATTR = 'data-msfbp-lightbox';

// Iframes in a popup's inline content keep their URL here and load only while that item is shown:
// a feed renders every popup up front, and loading all their players at once is slow and gets rate limited.
const LAZY_FRAME = 'iframe[data-msfbp-src]';
const itemFrames = (item) => {
	const id = /^#([A-Za-z_][\w:.-]*)$/.exec(item?.src || '')?.[1];
	const el = id ? document.getElementById(id) : null;
	return el ? [...el.querySelectorAll(LAZY_FRAME)] : [];
};
const showFrames = (item) => itemFrames(item).forEach(frame => {
	if (frame.getAttribute('src') !== frame.dataset.msfbpSrc) {
		frame.setAttribute('src', frame.dataset.msfbpSrc);
	}
});
const hideFrames = (item) => itemFrames(item).forEach(frame => frame.removeAttribute('src')); // Unloads the player, so it stops playing

// Binds the links of one gallery; returns the function that removes the binding.
export const bindLightbox = (group, options = {}) => {
	const Peekbox = window.Peekbox;
	if (!group || typeof Peekbox?.bind !== 'function') {
		return () => { };
	}

	return Peekbox.bind(`[${LIGHTBOX_ATTR}="${CSS.escape(String(group))}"]`, {
		groupAttr: LIGHTBOX_ATTR,
		className: 'msfbp-peekbox',
		on: {
			change: (viewer, item, previous) => {
				hideFrames(previous);
				showFrames(item);
			},
			close: (viewer) => viewer.items.forEach(hideFrames),
		},
		// Every word the lightbox shows. Peekbox fills in {current}, {total} and {n}; keep them as they are.
		labels: {
			dialog: __('Gallery', 'my-social-feeds'),
			hint: __('Use the arrow keys to move between items. Press Escape to close.', 'my-social-feeds'),
			position: /* translators: Lightbox position, for screen readers. Keep {current} (this item's number) and {total} (number of items) as they are. */ __('Item {current} of {total}', 'my-social-feeds'),
			counter: /* translators: Lightbox counter. Keep {current} (this item's number) and {total} (number of items) as they are. */ __('{current} / {total}', 'my-social-feeds'),
			close: __('Close', 'my-social-feeds'),
			prev: __('Previous', 'my-social-feeds'),
			next: __('Next', 'my-social-feeds'),
			zoomIn: __('Zoom in', 'my-social-feeds'),
			zoomOut: __('Zoom out', 'my-social-feeds'),
			zoom: __('Zoom', 'my-social-feeds'),
			reset: __('Reset', 'my-social-feeds'),
			actualSize: __('Actual size', 'my-social-feeds'),
			rotateLeft: __('Rotate left', 'my-social-feeds'),
			rotateRight: __('Rotate right', 'my-social-feeds'),
			flipH: __('Flip horizontally', 'my-social-feeds'),
			flipV: __('Flip vertically', 'my-social-feeds'),
			fullscreen: __('Full screen', 'my-social-feeds'),
			exitFullscreen: __('Exit full screen', 'my-social-feeds'),
			download: __('Download', 'my-social-feeds'),
			play: __('Play slideshow', 'my-social-feeds'),
			pause: __('Pause slideshow', 'my-social-feeds'),
			thumbnails: __('Thumbnails', 'my-social-feeds'),
			goTo: /* translators: Lightbox thumbnail button. Keep {n} (the item's number) as it is. */ __('Show item {n}', 'my-social-feeds'),
			loading: __('Loading', 'my-social-feeds'),
			video: __('Video', 'my-social-feeds'),
			page: __('Embedded page', 'my-social-feeds'),
			imageError: __('This image could not be loaded.', 'my-social-feeds'),
			contentError: __('This item could not be shown.', 'my-social-feeds'),
			elementMissing: __('The content for this item was not found on the page.', 'my-social-feeds'),
			frameBlocked: __('This page cannot be shown here.', 'my-social-feeds'),
			openInTab: __('Open in a new tab', 'my-social-feeds'),
		},
		...options,
	});
};

// Enter and Space open a lightbox trigger that is not a link.
export const onTriggerKeyDown = (event) => {
	if ('Enter' === event.key || ' ' === event.key) {
		event.preventDefault();
		event.currentTarget.click();
	}
};
