/**
 * Feeds for Pinterest: loads the latest pins of a board and lays them out.
 *
 * Every feed printed by the [pinterest] shortcode is a `.msfbp-pinfeed-feed` element whose
 * `data-msfbp-pinfeed` attribute holds its options (see BPFEED_Shortcode::script_options()).
 *
 * The pins come from Pinterest's public board widget endpoint
 * (https://api.pinterest.com/v3/pidgets/boards/<user>/<board>/pins/), requested by the
 * visitor's browser; the images are served by i.pinimg.com. See "External services" in readme.txt.
 *
 * Every feed is a CSS grid; masonry, carousel and justified are My Social Feeds Pro layouts.
 * The lightbox is part of this file.
 */
( function () {
	'use strict';

	var l10n = window.msfbpPinterestL10n || {};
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
	 * @param {Object} pin   Pin.
	 * @param {number} index Position in the feed.
	 * @return {HTMLElement} Item.
	 */
	function buildItem( pin, index ) {
		var item = document.createElement( 'div' );
		item.className = 'msfbp-pinfeed-item';

		var link = document.createElement( 'a' );
		link.className = 'msfbp-pinfeed-thumb';
		link.href = pin.large;
		link.setAttribute( 'data-msfbp-pinfeed-index', String( index ) );

		var img = document.createElement( 'img' );
		img.src = pin.thumb;
		img.alt = pin.alt;
		img.decoding = 'async';
		if ( pin.width && pin.height ) {
			img.width = pin.width;
			img.height = pin.height;
		}
		img.loading = 'lazy';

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
		var message = feed.querySelector( '.msfbp-pinfeed-message' );
		if ( message && text ) {
			message.textContent = text;
			message.hidden = false;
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
			dialog.className = 'msfbp-pinfeed-lightbox';
			dialog.hidden = true;
			dialog.setAttribute( 'role', 'dialog' );
			dialog.setAttribute( 'aria-modal', 'true' );
			dialog.setAttribute( 'aria-label', l10n.dialog || 'Image viewer' );

			var makeButton = function ( className, label, symbol, onClick ) {
				var button = document.createElement( 'button' );
				button.type = 'button';
				button.className = 'msfbp-pinfeed-lightbox__button ' + className;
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
			this.image.className = 'msfbp-pinfeed-lightbox__image';
			this.image.addEventListener( 'click', function ( event ) {
				event.stopPropagation();
			} );
			dialog.appendChild( this.image );

			this.closeButton = makeButton( 'msfbp-pinfeed-lightbox__close', l10n.close || 'Close', '×', function () {
				self.close();
			} );
			this.prevButton = makeButton( 'msfbp-pinfeed-lightbox__prev', l10n.previous || 'Previous image', '‹', function () {
				self.show( self.index - 1 );
			} );
			this.nextButton = makeButton( 'msfbp-pinfeed-lightbox__next', l10n.next || 'Next image', '›', function () {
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
			document.documentElement.classList.add( 'msfbp-pinfeed-lightbox-open' );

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
			document.documentElement.classList.remove( 'msfbp-pinfeed-lightbox-open' );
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
		if ( feed.getAttribute( 'data-msfbp-pinfeed-ready' ) ) {
			return;
		}
		feed.setAttribute( 'data-msfbp-pinfeed-ready', '1' );

		var options;
		try {
			options = JSON.parse( feed.getAttribute( 'data-msfbp-pinfeed' ) || '{}' );
		} catch ( error ) {
			return;
		}

		var items = feed.querySelector( '.msfbp-pinfeed-items' );
		if ( ! items || ! options.user || ! options.board ) {
			return;
		}

		feed.classList.add( 'msfbp-pinfeed-is-loading' );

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
				feed.classList.remove( 'msfbp-pinfeed-is-loading' );

				if ( ! pins.length ) {
					showMessage( feed, l10n.empty );
					return;
				}

				var fragment = document.createDocumentFragment();
				pins.forEach( function ( pin, index ) {
					fragment.appendChild( buildItem( pin, index ) );
				} );
				items.appendChild( fragment );

				if ( options.popup ) {
					items.addEventListener( 'click', function ( event ) {
						var link = event.target.closest( 'a.msfbp-pinfeed-thumb' );
						if ( ! link || ! items.contains( link ) ) {
							return;
						}
						event.preventDefault();
						lightbox.open( pins, parseInt( link.getAttribute( 'data-msfbp-pinfeed-index' ), 10 ) || 0 );
					} );
				}
			} )
			.catch( function () {
				feed.classList.remove( 'msfbp-pinfeed-is-loading' );
				showMessage( feed, l10n.loadError );
			} );
	}

	function initAll() {
		document.querySelectorAll( '.msfbp-pinfeed-feed[data-msfbp-pinfeed]' ).forEach( initFeed );
	}

	if ( 'loading' === document.readyState ) {
		document.addEventListener( 'DOMContentLoaded', initAll );
	} else {
		initAll();
	}
} )();
