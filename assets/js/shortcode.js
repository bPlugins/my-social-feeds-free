// The ShortCode column of the feed list: clicking a shortcode copies it.
( function () {
	var __ = window.wp && wp.i18n ? wp.i18n.__ : function ( text ) { return text; };

	document.addEventListener( 'click', function ( event ) {
		var input = event.target.closest ? event.target.closest( '.msfbp-shortcode-copy input' ) : null;
		if ( ! input ) {
			return;
		}
		var tooltip = input.parentNode.querySelector( '.msfbp-shortcode-tooltip' );

		input.select();
		input.setSelectionRange( 0, input.value.length );
		document.execCommand( 'copy' );

		tooltip.textContent = __( 'Copied Successfully!', 'my-social-feeds' );
		setTimeout( function () {
			tooltip.textContent = __( 'Copy To Clipboard', 'my-social-feeds' );
		}, 1500 );
	} );
} )();
