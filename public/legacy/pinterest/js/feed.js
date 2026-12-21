/**
 * Feeds for Pinterest: loads the latest pins of a board and lays them out.
 *
 * Every feed printed by the [pinterest] shortcode is a `.bpfeed-feed` element whose
 * `data-bpfeed` attribute holds its options (see BPFEED_Shortcode::script_options()).
 *
 * The pins come from Pinterest's public board widget endpoint
 * (https://api.pinterest.com/v3/pidgets/boards/<user>/<board>/pins/), requested by the
 * visitor's browser; the images are served by i.pinimg.com. See "External services" in readme.txt.
 *
 * Layouts: "default" (CSS grid), "masonry" (MiniMasonry), "slider" (Swiper) and
 * "justified" (justifiedGallery). The lightbox is part of this file.
 */
( function () {
	'use strict';

	var l10n = window.bpfeedL10n || {};
	var API_BASE = 'https://api.pinterest.com/v3/pidgets/boards/';
	var IMAGE_HOST = /^https:\/\/i\.pinimg\.com\//;

	/* ------------------------------------------------------------------ *
	 * Pins
	 * ------------------------------------------------------------------ */

	/**
	 * Address of a board's pins.
	 *
	 * @param {string} user  Pinterest user name.
	 * @param {string} board Board slug.
	 * @return {string} URL.
	 */
	function boardUrl( user, board ) {
		return API_BASE + encodeURIComponent( user ) + '/' + encodeURIComponent( board ) + '/pins/';
	}

	/**
	 * The same image in a large size, for the lightbox (i.pinimg.com/236x/… → /1200x/…).
	 *
	 * @param {string} url Thumbnail URL.
	 * @return {string} URL.
	 */
	function largeImage( url ) {
		return url.replace( /^(https:\/\/i\.pinimg\.com\/)\d+x\//, '$1' + '1200x/' );
	}

	/**
	 * Picks the image data the feed needs from the API response. Anything that is
	 * not an i.pinimg.com image is skipped.
	 *
	 * @param {Object} response Parsed API response.
	 * @param {string} board    Board slug, used as alt text when a pin has no description.
	 * @return {Array} Pins: { thumb, large, width, height, alt }.
	 */
	function readPins( response, board ) {
		var pins = response && response.data && Array.isArray( response.data.pins ) ? response.data.pins : [];
		var result = [];

		pins.forEach( function ( pin ) {
			var images = ( pin && pin.images ) || {};
			var image = images[ '564x' ] || images[ '237x' ] || images[ '236x' ];

			if ( ! image || ! IMAGE_HOST.test( image.url ) ) {
				return;
			}

			var description = typeof pin.description === 'string' ? pin.description.trim() : '';

			result.push( {
				thumb: image.url,
				large: largeImage( image.url ),
				width: parseInt( image.width, 10 ) || 0,
				height: parseInt( image.height, 10 ) || 0,
				alt: ( description || board ).slice( 0, 125 ),
			} );
		} );

		return result;
	}

	/**
	 * Builds one pin. Values are set as properties, never as HTML.
	 *
	 * @param {Object} pin    Pin.
	 * @param {number} index  Position in the feed.
	 * @param {string} layout Layout.
	 * @return {HTMLElement} Item.
	 */
	function buildItem( pin, index, layout ) {
		var item = document.createElement( 'div' );
		item.className = 'bpfeed-item' + ( 'slider' === layout ? ' swiper-slide' : '' );

		var link = document.createElement( 'a' );
		link.className = 'bpfeed-thumb';
		link.href = pin.large;
		link.setAttribute( 'data-bpfeed-index', String( index ) );

		var img = document.createElement( 'img' );
		img.src = pin.thumb;
		img.alt = pin.alt;
		img.decoding = 'async';
		if ( pin.width && pin.height ) {
			img.width = pin.width;
			img.height = pin.height;
		}
		if ( 'justified' !== layout ) {
			img.loading = 'lazy';
		}

		link.appendChild( img );
		item.appendChild( link );
		return item;
	}

	/**
	 * Shows a message in place of the feed.
	 *
	 * @param {HTMLElement} feed Feed element.
	 * @param {string}      text Message.
	 */
	function showMessage( feed, text ) {
		var message = feed.querySelector( '.bpfeed-message' );
		if ( message && text ) {
			message.textContent = text;
			message.hidden = false;
		}
	}

	/* ------------------------------------------------------------------ *
	 * Layouts
	 * ------------------------------------------------------------------ */

	/**
	 * Masonry: MiniMasonry places the items; the column count follows the setting
	 * and drops on narrow screens.
	 *
	 * @param {HTMLElement} items   Items container.
	 * @param {Object}      options Masonry options.
	 */
	function initMasonry( items, options ) {
		if ( typeof window.MiniMasonry !== 'function' ) {
			return;
		}

		var columns = Math.max( 1, options.columns || 4 );
		var gapX = options.colGap || 0;
		var gapY = options.rowGap || 0;
		var width = items.clientWidth || items.parentNode.clientWidth;

		var masonry = new window.MiniMasonry( {
			container: items,
			baseWidth: Math.max( 60, Math.floor( ( width - gapX * ( columns - 1 ) ) / columns ) - 1 ),
			gutterX: gapX,
			gutterY: gapY,
			surroundingGutter: false,
		} );

		var pending = null;
		items.querySelectorAll( 'img' ).forEach( function ( img ) {
			img.addEventListener( 'load', function () {
				window.clearTimeout( pending );
				pending = window.setTimeout( function () {
					masonry.layout();
				}, 50 );
			} );
		} );
	}

	/**
	 * Carousel: Swiper. Fade, flip and cards show one slide at a time.
	 *
	 * @param {HTMLElement} feed    Feed element.
	 * @param {Object}      options Slider options.
	 */
	function initSlider( feed, options ) {
		var container = feed.querySelector( '.bpfeed-swiper' );
		if ( ! container || typeof window.Swiper !== 'function' ) {
			return;
		}

		var single = 'slide' !== options.effect;
		var perView = function ( count ) {
			return single ? 1 : Math.max( 1, count || 1 );
		};

		var config = {
			effect: options.effect,
			loop: !! options.loop,
			mousewheel: !! options.mousewheel,
			spaceBetween: options.gap || 0,
			slidesPerView: perView( options.mobile ),
			navigation: {
				nextEl: container.querySelector( '.swiper-button-next' ),
				prevEl: container.querySelector( '.swiper-button-prev' ),
			},
			breakpoints: {
				577: { slidesPerView: perView( options.tablet ) },
				769: { slidesPerView: perView( options.desktop ) },
			},
		};

		if ( 'fade' === options.effect ) {
			config.fadeEffect = { crossFade: true };
		}

		if ( options.autoplay ) {
			config.autoplay = {
				delay: options.delay || 2500,
				disableOnInteraction: false,
			};
		}

		new window.Swiper( container, config );
	}

	/**
	 * Justified: Justified Gallery 4 sizes the rows. It is an ES module, loaded by
	 * justified.js, which may finish after the pins arrive.
	 *
	 * @param {HTMLElement} items   Items container.
	 * @param {Object}      options Justified options.
	 */
	function initJustified( items, options ) {
		var start = function () {
			var gallery = new window.bpfeedJustifiedGallery( items, {
				selector: '.bpfeed-item',
				imgSelector: 'a > img',
				rowHeight: 200,
				maxRowHeight: 800,
				margins: options.margin || 0,
				lastRow: options.lastRow || 'nojustify',
				captions: false,
				waitThumbnailsLoad: false,
				// Keep the pin's own image address (no size suffixes).
				thumbnailPath: function ( path ) {
					return path;
				},
			} );
			gallery.init();
		};

		if ( typeof window.bpfeedJustifiedGallery === 'function' ) {
			start();
		} else {
			document.addEventListener( 'bpfeed:justified-gallery-ready', start, { once: true } );
		}
	}

	/* ------------------------------------------------------------------ *
	 * Lightbox
	 * ------------------------------------------------------------------ */

	var lightbox = {
		element: null,
		image: null,
		pins: [],
		index: 0,
		returnFocus: null,

		/**
		 * Creates the dialog once.
		 */
		build: function () {
			if ( this.element ) {
				return;
			}

			var self = this;
			var dialog = document.createElement( 'div' );
			dialog.className = 'bpfeed-lightbox';
			dialog.hidden = true;
			dialog.setAttribute( 'role', 'dialog' );
			dialog.setAttribute( 'aria-modal', 'true' );
			dialog.setAttribute( 'aria-label', l10n.dialog || 'Image viewer' );

			var makeButton = function ( className, label, symbol, onClick ) {
				var button = document.createElement( 'button' );
				button.type = 'button';
				button.className = 'bpfeed-lightbox__button ' + className;
				button.setAttribute( 'aria-label', label );
				button.textContent = symbol;
				button.addEventListener( 'click', function ( event ) {
					event.stopPropagation();
					onClick();
				} );
				dialog.appendChild( button );
				return button;
			};

			this.image = document.createElement( 'img' );
			this.image.className = 'bpfeed-lightbox__image';
			this.image.addEventListener( 'click', function ( event ) {
				event.stopPropagation();
			} );
			dialog.appendChild( this.image );

			this.closeButton = makeButton( 'bpfeed-lightbox__close', l10n.close || 'Close', '×', function () {
				self.close();
			} );
			this.prevButton = makeButton( 'bpfeed-lightbox__prev', l10n.previous || 'Previous image', '‹', function () {
				self.show( self.index - 1 );
			} );
			this.nextButton = makeButton( 'bpfeed-lightbox__next', l10n.next || 'Next image', '›', function () {
				self.show( self.index + 1 );
			} );

			dialog.addEventListener( 'click', function () {
				self.close();
			} );
			dialog.addEventListener( 'keydown', function ( event ) {
				self.onKeydown( event );
			} );

			document.body.appendChild( dialog );
			this.element = dialog;
		},

		/**
		 * Opens the dialog at a pin.
		 *
		 * @param {Array}  pins  Pins of the feed.
		 * @param {number} index Pin to show.
		 */
		open: function ( pins, index ) {
			this.build();
			this.pins = pins;
			this.returnFocus = document.activeElement;
			this.element.hidden = false;
			document.documentElement.classList.add( 'bpfeed-lightbox-open' );

			var several = pins.length > 1;
			this.prevButton.hidden = ! several;
			this.nextButton.hidden = ! several;

			this.show( index );
			this.closeButton.focus();
		},

		/**
		 * Shows a pin; wraps around at both ends.
		 *
		 * @param {number} index Pin to show.
		 */
		show: function ( index ) {
			var count = this.pins.length;
			if ( ! count ) {
				return;
			}
			this.index = ( ( index % count ) + count ) % count;
			var pin = this.pins[ this.index ];
			this.image.src = pin.large;
			this.image.alt = pin.alt;
		},

		/**
		 * Closes the dialog and gives focus back to the pin that opened it.
		 */
		close: function () {
			if ( ! this.element || this.element.hidden ) {
				return;
			}
			this.element.hidden = true;
			this.image.removeAttribute( 'src' );
			document.documentElement.classList.remove( 'bpfeed-lightbox-open' );
			if ( this.returnFocus && typeof this.returnFocus.focus === 'function' ) {
				this.returnFocus.focus();
			}
		},

		/**
		 * Escape closes, arrow keys browse, Tab stays inside the dialog.
		 *
		 * @param {KeyboardEvent} event Event.
		 */
		onKeydown: function ( event ) {
			if ( 'Escape' === event.key ) {
				event.preventDefault();
				this.close();
			} else if ( 'ArrowLeft' === event.key ) {
				event.preventDefault();
				this.show( this.index - 1 );
			} else if ( 'ArrowRight' === event.key ) {
				event.preventDefault();
				this.show( this.index + 1 );
			} else if ( 'Tab' === event.key ) {
				var buttons = Array.prototype.filter.call(
					this.element.querySelectorAll( 'button' ),
					function ( button ) {
						return ! button.hidden;
					}
				);
				var first = buttons[ 0 ];
				var last = buttons[ buttons.length - 1 ];
				if ( event.shiftKey && document.activeElement === first ) {
					event.preventDefault();
					last.focus();
				} else if ( ! event.shiftKey && document.activeElement === last ) {
					event.preventDefault();
					first.focus();
				}
			}
		},
	};

	/* ------------------------------------------------------------------ *
	 * Feeds
	 * ------------------------------------------------------------------ */

	/**
	 * Loads and lays out one feed.
	 *
	 * @param {HTMLElement} feed Feed element.
	 */
	function initFeed( feed ) {
		if ( feed.getAttribute( 'data-bpfeed-ready' ) ) {
			return;
		}
		feed.setAttribute( 'data-bpfeed-ready', '1' );

		var options;
		try {
			options = JSON.parse( feed.getAttribute( 'data-bpfeed' ) || '{}' );
		} catch ( error ) {
			return;
		}

		var items = feed.querySelector( '.bpfeed-items' );
		if ( ! items || ! options.user || ! options.board ) {
			return;
		}

		feed.classList.add( 'bpfeed-is-loading' );

		window
			.fetch( boardUrl( options.user, options.board ), { credentials: 'omit' } )
			.then( function ( response ) {
				if ( ! response.ok ) {
					throw new Error( 'HTTP ' + response.status );
				}
				return response.json();
			} )
			.then( function ( response ) {
				var pins = readPins( response, options.board );
				feed.classList.remove( 'bpfeed-is-loading' );

				if ( ! pins.length ) {
					showMessage( feed, l10n.empty );
					return;
				}

				var fragment = document.createDocumentFragment();
				pins.forEach( function ( pin, index ) {
					fragment.appendChild( buildItem( pin, index, options.layout ) );
				} );
				items.appendChild( fragment );

				if ( options.popup ) {
					items.addEventListener( 'click', function ( event ) {
						var link = event.target.closest( 'a.bpfeed-thumb' );
						if ( ! link || ! items.contains( link ) ) {
							return;
						}
						event.preventDefault();
						lightbox.open( pins, parseInt( link.getAttribute( 'data-bpfeed-index' ), 10 ) || 0 );
					} );
				}

				if ( 'masonry' === options.layout ) {
					initMasonry( items, options.masonry || {} );
				} else if ( 'slider' === options.layout ) {
					initSlider( feed, options.slider || {} );
				} else if ( 'justified' === options.layout ) {
					initJustified( items, options.justified || {} );
				}
			} )
			.catch( function () {
				feed.classList.remove( 'bpfeed-is-loading' );
				showMessage( feed, l10n.loadError );
			} );
	}

	function initAll() {
		document.querySelectorAll( '.bpfeed-feed[data-bpfeed]' ).forEach( initFeed );
	}

	if ( 'loading' === document.readyState ) {
		document.addEventListener( 'DOMContentLoaded', initAll );
	} else {
		initAll();
	}
} )();
