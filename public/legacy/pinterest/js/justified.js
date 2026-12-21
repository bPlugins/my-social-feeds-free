/**
 * Feeds for Pinterest: loads Justified Gallery 4 (an ES module) for feeds with the
 * Justified layout and hands it to feed.js, which is a classic script.
 */
import { JustifiedGallery } from '@msfbp/pinterest-justified-gallery';

window.bpfeedJustifiedGallery = JustifiedGallery;
document.dispatchEvent( new Event( 'bpfeed:justified-gallery-ready' ) );
