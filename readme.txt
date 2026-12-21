=== My Social Feeds – bring your social content into WordPress ===
Contributors: bplugins, abuhayat, farazi1, btechnologies
Donate link: https://www.buymeacoffee.com/abuhayat
Tags: block, instagram feed, tiktok feed, pinterest feed, twitter feed
Requires at least: 6.5
Tested up to: 7.0
Stable tag: 1.0.9
Requires PHP: 7.1
License: GPLv3 or later
License URI: http://www.gnu.org/licenses/gpl-3.0.html

Embed Instagram, TikTok, Pinterest, and Twitter feeds easily using Gutenberg blocks.

== Description ==

**My Social Feeds** is a powerful Gutenberg block plugin that lets you embed social media feeds on your WordPress website. You can display Instagram posts, TikTok videos, Pinterest pins, and Twitter timelines with full control over layout, design, and behavior.

Simply add your social access token where required, customize the layout, and you’re ready to go.

**[Demos](https://bplugins.com/products/social-feed-block/#demos) | [Get Pro Version](https://bplugins.com/products/my-social-feeds/#pricing) | [Documentation](https://www.youtube.com/watch?v=9zLjvdAV60A)**

https://www.youtube.com/watch?v=9zLjvdAV60A

== Features ==

### Instagram Feed
- Cache time configuration.
- Control number of displayed items.
- Column, row gap, and column gap settings.
- Open gallery item links.
- Open links in a new tab.
- Show/Hide profile.
- Adjustable profile image size.
- Show/Hide Load More, Caption, and Follow buttons.
- Background color control.
- Border and padding settings.
- Image effects: rotate in, rotate out, shine, zoom in, zoom out.

### New Free Features
- Three new Gutenberg blocks added

### TikTok Feed (Free)
- Authorization, remove authorization, and cache clear options.
- Show TikTok profile and feeds.
- Feed-only display option.
- Device-based feed per page control.
- Show/Hide profile elements:
  - Profile image
  - Profile name
  - Share button
  - Info count
  - Biography
- Profile alignment, color, background, and padding.
- Share button padding, color, and hover color.
- Video layout column control.
- Column gap and row gap options.
- Video popup with slider and thumbnail.
- Load more button color and hover color.
- Default load: 9 videos.

### Pinterest Pins (Free)
- Show/Hide Profile, Pins, Image, Name, About, Follower Count, Pin Count, Follow Button
- Aspect ratio selection: 16:9, 4:3, 1:1, 3:4, 9:16
- Portrait ratio support (9:16)
- Adjustable columns with slider and manual input
- Column and row gap control
- Responsive layout controls
- Lightbox enable/disable
- Lightbox controls: Info Bar, Zoom In, Zoom Out, Slide Show, Thumbs, Close (show/hide)
- Profile background, image overlay, overlay color, transform, and border settings
- Name, About, Count typography and color settings
- Button typography, colors, hover colors, padding, and border setting

### Twitter (Free)
- Add Twitter Timeline
- Timeline style options: height, width, scrolling, theme
- Add Twitter Follow Button
- Add Tweet Button
- Follow button styling: color, background, font size, padding

== Pro Features ==

### Instagram Feed
- Show feed details in popup modal
- Show Name and Biography in profile area
- Follow button in footer area
- Different profile photo size in popup
- Remove caption hashtags
- Username, name, biography color control
- Follow button color settings

### TikTok (Pro)
- Show/Hide videos and content.
- Videos per page control.
- Video overlay like, share, view count show/hide.
- Overlay icon color control.
- Load more button text change.
- Cache time control.
- Profile layout selection.
- Profile name typography and color.
- Share button text and typography.
- Info count and text color control.
- Lightbox video show option.
- “View on TikTok” button show/hide.
- Modal content show/hide.
- Layout types: Default, Slider, Masonry.
- Image ratio selection.
- Gallery background and overlay color.
- Content icon size control.
- Button typography, colors, padding.
- Pattern support.
- Masonry layout video info show/hide.

### Pinterest Pins (Pro)
- Show/Hide pins.
- Layouts: Default, Masonry, Slider, Justified.
- Image ratio control.
- Popup control show/hide (Zoom, Toggle, etc.).
- Image overlay, transform, and overlay color.
- Typography control for Name, About, Count, Button.
- Lightbox controls: Toggle 1:1, Rotate CCW, Rotate CW, Flip X, Flip Y (show/hide).

### Twitter (Pro)
- Hide timeline header and footer.
- Timeline language translation.
- Latest Twitter icon support.
- Tweet button with custom text.
- Hashtag support.
- Embed videos from specific tweets.
- Embed specific Twitter posts.

== How to Use ==
- Install the **My Social Feeds** plugin
- Add the **My Social Feeds** block from the “Widgets” category in Gutenberg
- Customize settings from the right sidebar
- Enjoy!

== Feedback ==
Did you like this plugin or have suggestions?  
[Send feedback](mailto:support@bplugins.com)

== Check Out Our Plugins ==

🔥 **b Blocks** – https://bblockswp.com  
🔥 **HTML5 Audio Player** – https://bplugins.com/products/html5-audio-player  
🔥 **HTML5 Video Player** – https://bplugins.com/products/html5-video-player  
🔥 **PDF Poster** – https://bplugins.com/products/pdf-poster  
🔥 **StreamCast** – https://bplugins.com/products/streamcast-radio-player  
🔥 **3D Viewer** – https://bplugins.com/products/3d-viewer  

== Installation ==

= From Gutenberg Editor =
1. Open Gutenberg Editor
2. Search for **My Social Feeds**
3. Add the block

= Upload =
1. Upload `my-social-feeds.zip`
2. Install and activate

= Manual =
1. Upload to `/wp-content/plugins/`
2. Activate from Plugins menu

== FAQ ==

= Is My Social Feeds free? =
Yes, it’s a free Gutenberg block plugin.

= Does it work with any theme? =
Yes, it works with all standard WordPress themes.

= Where are settings located? =
In the Gutenberg editor’s right sidebar.

= How many times can I use it? =
Unlimited.

= Where can I get support? =
https://wordpress.org/support/plugin/my-social-feeds/

== Changelog ==

= 1.0.9 - 21 December, 2026 =
* Security: The Instagram access token is no longer printed in the page. Feeds load through the site's server, which keeps the token and caches the result.
* Security: Pinterest board requests are signed and cached on the server. TikTok video requests are limited to 20 per page and only accept "Load More" positions that came from TikTok.
* New: The shortcodes of the separate plugins, [etf id], [timeline], [follow_button] and [pinterest id], keep working after those plugins are deactivated.
* Changed: The lightbox now uses Peekbox (MIT) instead of Fancybox. The Pinterest toolbar settings you saved are kept.
* Changed: All block and lightbox texts can be translated (text domain my-social-feeds).
* Update: Swiper 14.5.0, React Router 7.18.8, react-responsive-masonry 2.9.1, immer 11.2.15, Justified Gallery 3.8.1, Freemius Lite 2.3.2 and bpl-tools 3.1.2.
* Fixed: The Settings link on the Plugins page and the Instagram "Create an account" link open the account settings page.
* Fixed: The TikTok accounts page no longer stays on "Loading..." when the request fails, and saving or deleting an Instagram token shows an error when it fails.
* Fixed: The row and column gaps of the Pinterest masonry layout.
* Removed: Unused files, libraries and debug output.
* Added: Build-from-source instructions in this readme.

= 1.0.8 - 2 December, 2026 =
* New: Black Friday deal page under the My Social Feeds menu, with live sale prices and a countdown. It shows only until the sale ends, and only on sites without Pro.
* Update: The Black Friday banners and the link on the Plugins page now open the deal page.

= 1.0.7 - 17 November, 2026 =
* New: Added Black Friday / Cyber Monday promotional banner and dashboard notifications.
* Update: Added Black Friday special discount action link and UI enhancements.

= 1.0.6 - 10 June, 2026 =
* Features to change the text of the 'Follow' and 'Load More' buttons are available.
* Added new modern dashboard;
* New: Redesigned the Copy Shortcode button with a modern one-click UI showing clear 'Copy' and 'Copied!' states.
* Improvement: Shortcode copy now works reliably on non-secure (HTTP/localhost) sites via a clipboard fallback.

= 1.0.5 - 24 April, 2026 =
* Wordfence Security issues fixed:

= 1.0.4 - 18 April, 2026 =
* Security Fix: Resolved a Wordfence-identified 'Missing Authorization' vulnerability to prevent unauthenticated access.

= 1.0.3 - 11 April, 2026 =
* Added a new modern dashboard;

= 1.0.2 - 5 Feb, 2026 = 
* New: Three new Gutenberg blocks have been added: TikTok Feeds, Pinterest Pins, and Twitter.

= 1.0.1 – 24 Nov, 2025 =
* Modern dashboard added.

= 1.0.0 = 
* Initial release

== Upgrade Notice ==

= 1.0.7 =
Upgrade to 1.0.7 for Black Friday promotions and latest UI improvements.

= 1.0.6 - 10 June, 2026 =
* New: Redesigned Copy Shortcode button with a modern one-click UI; copy now works on HTTP/localhost too.
* Features to change the text of the 'Follow' and 'Load More' buttons are available.

= 1.0.5 - 24 April, 2026 =
* Wordfence Security issues fixed:

= 1.0.4 - 18 April, 2026 =
* Security Fix: Resolved a Wordfence-identified 'Missing Authorization' vulnerability to prevent unauthenticated access.

= 1.0.3 - 11 April, 2026 =
* Added a new modern dashboard;

= 1.0.2 - 5 Feb, 2026 =
* New: Three new Gutenberg blocks have been added: TikTok Feeds, Pinterest Pins, and Twitter.

= 1.0.1 – 24 Nov, 2025 =
* Modern dashboard added.

= 1.0.0 =
* Initial release

== Source Code ==

You can find the source code, report bugs, and contribute to the development of this plugin on our GitHub repository:
[**My Social Feeds on GitHub**](https://github.com/bPlugins/my-social-feeds-free)

= Building from source =

The `build/` folder is compiled from `src/` with @wordpress/scripts. The source also imports shared components from bpl-tools, which must sit next to this plugin's folder with the name `bpl-tools`:

    plugins/
      bpl-tools/
      my-social-feeds/

1. Clone both repositories side by side, at the commits used for this release (this release: tag 1.0.9):
   `git clone --branch 1.0.9 https://github.com/bPlugins/my-social-feeds-free.git my-social-feeds`
   `git clone https://github.com/bPlugins/bpl-tools.git bpl-tools && git -C bpl-tools checkout v3.1.2` (commit 0a9d0dca8d22b4146aac65b1f96096c6ba769d2b)
2. Install bpl-tools' dependencies: `cd bpl-tools && npm install`
3. Install this plugin's dependencies: `cd ../my-social-feeds && npm ci`
4. Build: `npm run build` (or `npm run zip` to also make the plugin zip).

Tested with Node.js 22 and npm 10.

== Third-party Libraries ==

= Peekbox =
* Used for: Lightbox popup of the Instagram, TikTok and Pinterest feeds
* Version: 1.1.1
* Source: https://github.com/bPlugins/peekbox (readable build shipped in public/vendor/peekbox/peekbox.umd.js)
* License: MIT
* License URI: https://opensource.org/licenses/MIT


= Swiper =
* Used for: Pinterest carousel (bundled in the block build, and public/legacy/pinterest/vendor/swiper for the [pinterest] shortcode)
* Version: 14.5.0
* Source: https://github.com/nolimits4web/swiper
* License: MIT

= Justified Gallery =
* Used for: Pinterest justified layout. jQuery plugin 3.8.1 in public/js/justifiedGallery.min.js; ES module 4.0.2 in public/legacy/pinterest/vendor/justified-gallery for the [pinterest] shortcode
* Source: https://github.com/miromannino/Justified-Gallery
* License: MIT

= MiniMasonry =
* Used for: Masonry layout of the [pinterest] shortcode
* Version: 1.3.2
* Source: https://github.com/Spope/MiniMasonry.js
* License: MIT

= bpl-tools =
* Version: 3.1.2 (commit 0a9d0dca8d22b4146aac65b1f96096c6ba769d2b), compiled into `build/`. See "Building from source".
* Source / GitHub: https://github.com/bPlugins/bpl-tools
* License: GPL-2.0-or-later – https://www.gnu.org/licenses/gpl-2.0.html
* Purpose: Shared utility library providing admin dashboard components and common Gutenberg editor controls.
* External Services: The library may connect to bPlugins, WordPress.org, and Freemius services for product data and checkout functionality. See full details: https://github.com/bPlugins/bpl-tools#external-requests--why-they-are-made

= Freemius Lite SDK =

* **Version:** 2.3.2
* **Source:** [https://bplugins.com/](https://bplugins.com/)
* **GitHub:** [https://github.com/bPlugins/freemius-lite-sdk](https://github.com/bPlugins/freemius-lite-sdk)
* **License:** GPL-2.0-or-later – [https://www.gnu.org/licenses/gpl-2.0.html](https://www.gnu.org/licenses/gpl-2.0.html)
* **Purpose:** Provides an opt-in consent form for usage tracking and analytics to help improve the plugin. No data is sent before explicit user consent.
* **External Services:** Communicates with `api.bplugins.com` (activation events) and `wp.freemius.com` (opt-in processing) only after user opt-in. See [bPlugins Privacy Policy](https://bplugins.com/privacy-policy) and [Freemius Privacy Policy](https://freemius.com/privacy/).
