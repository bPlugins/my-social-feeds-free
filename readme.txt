=== My Social Feeds – Social Media Feed Embedder ===
Contributors: bplugins, abuhayat, farazi1, btechnologies
Donate link: https://www.buymeacoffee.com/abuhayat
Tags: block, instagram feed, tiktok feed, pinterest feed, twitter feed
Requires at least: 6.5
Tested up to: 7.2
Stable tag: 1.0.10
Requires PHP: 7.4
License: GPLv3 or later
License URI: https://www.gnu.org/licenses/gpl-3.0.html

Embed Instagram, TikTok, Pinterest, and Twitter feeds easily using Gutenberg blocks.

== Description ==

**My Social Feeds** is a powerful Gutenberg block plugin that lets you embed social media feeds on your WordPress website. You can display Instagram posts, TikTok videos, Pinterest pins, and Twitter timelines with full control over layout, design, and behavior.

Simply add your social access token where required, customize the layout, and you’re ready to go.

**[Demos](https://bplugins.com/products/my-social-feeds/#demos) | [Get Pro Version](https://bplugins.com/products/my-social-feeds/pricing/) | [Documentation](https://bplugins.com/docs/my-social-feeds/)**

https://www.youtube.com/watch?v=9zLjvdAV60A

== Features ==

### Instagram Feed
- Cache time configuration.
- Control number of displayed items.
- Columns, row gap and column gap settings.
- Open gallery item links, in the same or a new tab.
- Show/Hide profile, with adjustable profile image size and username color.
- Show/Hide Load More, Caption and Follow buttons; Follow button in the header or footer, with custom text.
- Caption styles: overlay top, center, bottom, or below the image.
- Follow and Load More button colors.
- Background color, border and padding settings.
- Image effects: rotate in, rotate out, shine, zoom in, zoom out.

### TikTok Feed
- Connect accounts, choose an account and clear the cache.
- Show TikTok profile and feeds, or the feed only.
- Videos per page for each device.
- Show/Hide profile elements: image, name, share button, following, followers, likes and biography.
- Profile alignment, color, background and padding.
- Name, share button, info count and biography typography and colors; share button text.
- Video columns, column gap and row gap.
- Video overlay like, comment and view counts, with overlay and icon colors and icon size.
- Video cover image ratio.
- Video popup with slider and thumbnails.
- Load More button text, typography, colors and padding.

### Pinterest Pins
- Show/Hide Profile, Pins, Image, Name, About, Follower Count, Pin Count, Follow Button.
- Aspect ratio selection: 16:9, 4:3, 1:1, 3:4, 9:16.
- Columns for each device, column gap and row gap.
- Lightbox buttons: Info Bar, Zoom In, Zoom Out, Slide Show, Thumbs, Close (show/hide).
- Profile background; image overlay, overlay color, transform and border.
- Name, About, Count and Button typography and colors; button border.

### Twitter
- Twitter Timeline: width, height, scrolling and theme.
- Twitter Follow Button.
- Tweet Button with custom text.
- Button icon size, typography, colors and padding.

== Pro Features ==

### Instagram Feed
- Show feed details in a popup modal, with its own profile photo size.
- Show Name and Biography in the profile area, with their colors.
- Remove caption hashtags and set the caption length.

### TikTok (Pro)
- Profile layouts: card and compact.
- Video layouts: slider and masonry, with masonry video info.
- Details panel in the video popup.
- "View on TikTok" button.
- Cache time control.

### Pinterest Pins (Pro)
- Layouts: masonry, carousel and justified.
- Lightbox buttons: Actual size, Rotate left, Rotate right, Flip horizontal, Flip vertical.

### Twitter (Pro)
- Post, Video and Hashtag feed types.
- Twitter block: timeline header, footer and language.
- X icon for the buttons.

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

= My [pinterest id] feed from Feeds for Pinterest used masonry, carousel or justified. Why does it show as a grid? =
My Social Feeds keeps the shortcodes of the separate Feeds for Pinterest plugin working, and shows those feeds as the grid. Masonry, carousel and justified are layouts of My Social Feeds Pro. The feed's other settings (columns, gaps, image ratio, overlay, border) still apply, and its saved layout is kept, not deleted.

= Does it load Google Fonts? =
No. A font family chosen in a block's Typography is used only if your theme or the visitor's device already has it; nothing is loaded from Google.

= Can I add other blocks to a feed in My Social Feeds > Add New? =
Yes, but the [msfbp-social-feeds id] shortcode shows only the feed block of the post. Other blocks, such as a paragraph with notes, stay in the post and are not printed by the shortcode.

= I also use Easy Twitter Feeds, Feeds for TikTok or Feeds for Pinterest. =
They use the same block names as My Social Feeds. While one of them is active, its block stays in use and My Social Feeds shows a notice on the Plugins screen; deactivate the older plugin to use the block of My Social Feeds. Nothing is deactivated for you, and your saved blocks are not changed.

= Where can I get support? =
https://wordpress.org/support/plugin/my-social-feeds/

== Changelog ==

= 1.0.10 - 22 December, 2026 =
* Security: Style values saved in blocks are checked before they are printed; values such as url() are dropped.
* Security: The Instagram cache request checks a nonce, Instagram tokens are sent in the request body instead of the address, and TikTok tokens no longer stay in the address bar after connecting an account.
* Security: The feed shortcode prints only the feed block of a feed post, whatever else the post holds.
* Changed: Other blocks can be added to a feed post; the shortcode still shows only its feed.
* Security: The Twitter button padding and the TikTok icon colour are checked like the other style values, and the colour controls in the editor show only valid colours.
* Security: The Instagram and Pinterest previews in the editor no longer store a cache entry for an account or board the site does not use; only feeds shown on the site are cached.
* Changed: A feed's data-attributes in the page hold only the settings the free feed uses; Pro-only settings saved in a block stay in the post.
* Changed: The free version has no Pro features: Pro-only layouts and options were removed from the blocks, and old [pinterest id] feeds saved as masonry, carousel or justified show as a grid. Saved settings are kept.
* Changed: The block settings show one "More options in My Social Feeds Pro" link instead of Pro panels.
* Changed: My Social Feeds no longer deactivates Easy Twitter Feeds, Feeds for TikTok or Feeds for Pinterest. While one of them is active, its block is used and a notice explains how to switch.
* Changed: Google Fonts are no longer loaded; the theme's font is used. The dashboard loads nothing from other sites: prices are included, and demos and the video open in a new tab.
* Changed: Stored names and requests now use the msfbp prefix. TikTok accounts are copied to the new option on update.
* Removed: The opt-in screen (Freemius Lite) and the Black Friday notices. Their stored data is removed on update.
* Fixed: TikTok loads a video's player only when it is opened, old TikTok blocks without a chosen account show the first account to visitors, opening the editor no longer clears the TikTok cache, and a failing token renewal is retried every 15 minutes instead of on every page.
* Fixed: Broken documentation, review and demo links, and the TikTok block icon.
* Fixed: Pages with a TikTok or Pinterest feed no longer load the block editor's components and their CSS, and the blocks' CSS no longer styles anything outside them.
* Fixed: A failed Instagram or TikTok request is cached for a few minutes, so an unreachable service is not called on every page view.
* Fixed: The blocks' editor CSS no longer changes the editor itself or other blocks.
* Fixed: The dashboard's Our Plugins tab works on WordPress 6.5 and shows which plugins are installed.
* Fixed: The Typography setting of the Instagram Load More button is saved; before, a change in the editor was lost.
* Changed: The class names and ids of the feeds, the editor and the dashboard now start with msfbp- (for example .galleryItem is now .msfbp-gallery-item, .feedItem is .msfbp-feed-item and .caption is .msfbp-caption). If your theme has custom CSS for the feeds, update it to the new names. Saved blocks and their settings are not changed.
* Changed: All texts, including the shared controls, use the my-social-feeds text domain, so the whole plugin can be translated.
* Update: Immer 11.2.26.
* Removed: Unused editor and dashboard styles (bpl-tools and WordPress component rules no control uses) and unused Instagram editor code.
* Changed: The build takes every package bpl-tools imports from this plugin, at pinned versions, so it is the same on every machine.
* Added: A "Clear feed cache" button on the Instagram accounts page.
* Changed: Requires PHP 7.4. Tested up to WordPress 7.2.

= 1.0.9 - 21 December, 2026 =
* Security: The Instagram access token is no longer printed in the page. Feeds load through the site's server, which keeps the token and caches the result.
* Security: Pinterest board requests are signed and cached on the server. TikTok video requests are limited to 20 per page and only accept "Load More" positions that came from TikTok.
* New: The shortcodes of the separate plugins, [etf id], [timeline], [follow_button] and [pinterest id], keep working after those plugins are deactivated.
* Changed: The lightbox now uses Peekbox (MIT) instead of Fancybox. The Pinterest toolbar settings you saved are kept.
* Changed: All block and lightbox texts can be translated (text domain my-social-feeds).
* Update: Swiper 14.5.0, React Router 7.18.8, react-responsive-masonry 2.9.1, immer 11.2.15, Justified Gallery 3.8.1, Freemius Lite 2.3.2 and bpl-tools 3.1.2.
* Fixed: The Settings link on the Plugins page and the Instagram "Create an account" link open the account settings page.
* Fixed: The TikTok accounts page no longer stays on "Loading..." when the request fails, and saving or deleting an Instagram token shows an error when it fails.
* Fixed: The row and column gaps of the Pinterest masonry layout (masonry is a Pro layout since 1.0.10).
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

= 1.0.10 =
Security fixes and WordPress.org compliance. After updating, clear your page cache so pages load the new feed requests. The feeds' class names now start with msfbp-: update custom CSS that targets the old names.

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

1. Clone both repositories side by side, at the commits used for this release (this release: tag 1.0.10):
   `git clone --branch 1.0.10 https://github.com/bPlugins/my-social-feeds-free.git my-social-feeds`
   `git clone https://github.com/bPlugins/bpl-tools.git bpl-tools && git -C bpl-tools checkout v3.1.2` (commit 0a9d0dca8d22b4146aac65b1f96096c6ba769d2b)
2. Install this plugin's dependencies: `cd my-social-feeds && npm ci`
3. Build: `npm run build` (or `npm run zip` to also make the plugin zip).

bpl-tools needs no `npm install`: every package its files import comes from this plugin's node_modules, at the versions this plugin's package-lock.json pins (webpack.config.js maps them), so the build is the same on every machine.

Tested with Node.js 22 and npm 10.

== External services ==

My Social Feeds shows content from the social networks you choose, so it connects to them. Nothing is sent before you add a block or connect an account, and no data about your site or its visitors is collected by bPlugins.

= Instagram (Meta) =
* What and why: the profile and posts of the Instagram account you connect, to show its feed.
* Data sent: the account's access token, from your site's server to graph.instagram.com (graph.facebook.com for business accounts saved by the older Instagram Feed plugin). The token is never printed in your pages. Visitors' browsers load the post images from Instagram's servers and open posts on instagram.com.
* When: when a page with an Instagram block is shown and the cached feed has expired, and in the editor.
* Terms: https://help.instagram.com/581066165581870 · Privacy: https://privacycenter.instagram.com/policy

= TikTok =
* What and why: the profile and videos of the TikTok account you connect, to show its feed; the video player when a visitor opens a video.
* Data sent: the account's access token, from your site's server to open.tiktokapis.com. Visitors' browsers load the video covers from TikTok's servers and, only when they open a video, the player from www.tiktok.com.
* When: when a page with a TikTok block is shown and the cached feed has expired, in the editor, and when a visitor opens a video.
* Terms: https://www.tiktok.com/legal/terms-of-service · Privacy: https://www.tiktok.com/legal/privacy-policy

= TikTok sign-in through bPlugins =
* What and why: TikTok allows sign-in only from a registered address, so connecting an account goes through api.bplugins.com, which returns the TikTok token to your site. Expired tokens are renewed the same way.
* Data sent: your dashboard's address to return to when connecting; the account's refresh token, from your site's server, when renewing it.
* When: only when an admin clicks Connect in My Social Feeds > Settings, and when a connected account's token expires.
* Terms: https://bplugins.com/terms-of-service/ · Privacy: https://bplugins.com/privacy-policy/

= Pinterest =
* What and why: the profile and pins of the Pinterest user and board you enter, to show them.
* Data sent: the user and board name to api.pinterest.com, from your site's server for the block and from the visitor's browser for old [pinterest id] feeds. Visitors' browsers load the pin images from i.pinimg.com.
* When: when a page with a Pinterest block or [pinterest id] feed is shown and the cached data has expired, and in the editor.
* Terms: https://policy.pinterest.com/terms-of-service · Privacy: https://policy.pinterest.com/privacy-policy

= X (Twitter) =
* What and why: the X timeline, Follow button and Tweet button you add.
* Data sent: the visitor's browser loads the timeline from syndication.twitter.com (and platform.twitter.com for the [timeline] and [follow_button] shortcodes), with the username you entered. The buttons open twitter.com only when clicked.
* When: when a page with a Twitter block or the [etf id], [timeline] or [follow_button] shortcode is shown.
* Terms: https://x.com/tos · Privacy: https://x.com/privacy

= Freemius checkout =
* What and why: buying My Social Feeds Pro. The Pricing and Feature Comparison pages of the dashboard use plan data bundled in the plugin and make no request.
* Data sent: nothing from your site. A "Buy" or "Get Pro" button opens checkout.freemius.com in a new tab, where you enter your details yourself.
* When: only when you click such a button.
* Terms: https://freemius.com/terms/ · Privacy: https://freemius.com/privacy/

= Links in the dashboard =
The dashboard's Demos, documentation, video and Our Plugins links open bplugins.com, wptiktokfeed.com, social.bplugins.com, bblockswp.com, youtube.com and wordpress.org in a new tab, only when clicked. The dashboard's images are bundled with the plugin.

== Third-party Libraries ==

= Peekbox =
* Used for: Lightbox popup of the Instagram, TikTok and Pinterest feeds
* Version: 1.1.1
* Source: https://github.com/bPlugins/peekbox (readable build shipped in public/vendor/peekbox/peekbox.umd.js)
* License: MIT
* License URI: https://opensource.org/licenses/MIT


= bpl-tools =
* Version: 3.1.2 (commit 0a9d0dca8d22b4146aac65b1f96096c6ba769d2b), compiled into `build/`. See "Building from source".
* Source / GitHub: https://github.com/bPlugins/bpl-tools
* License: GPL-2.0-or-later – https://www.gnu.org/licenses/gpl-2.0.html
* Purpose: Shared utility library providing admin dashboard components and common Gutenberg editor controls.
* External Services: none in this plugin. Its dashboard uses the bundled-data components (PricingBase, FeatureCompareBase), so it requests nothing from bPlugins, Freemius or WordPress.org.

= dnd kit =
* Used for: the shared bpl-tools controls compiled into the blocks' editor scripts
* Version: @dnd-kit/core 6.3.1, @dnd-kit/sortable 10.0.0, @dnd-kit/utilities 3.2.2, @dnd-kit/modifiers 9.0.0, @dnd-kit/accessibility 3.1.1
* Source: https://github.com/clauderic/dnd-kit
* License: MIT

= Ace and react-ace =
* Used for: the code editor control of bpl-tools, compiled into the blocks' editor scripts
* Version: ace-builds 1.45.2, react-ace 15.0.0 (with fast-equals 5.4.8, diff-match-patch 1.0.5 and prop-types 15.8.1)
* Source: https://github.com/ajaxorg/ace-builds, https://github.com/securingsincity/react-ace
* License: BSD-3-Clause (Ace), MIT (react-ace, fast-equals, prop-types), Apache-2.0 (diff-match-patch)

= select-pure =
* Used for: the multiple-select control of bpl-tools, compiled into the blocks' editor scripts
* Version: 0.6.3
* Source: https://github.com/dudyn5ky1/select-pure
* License: MIT

= React Router =
* Used for: the tabs of the admin dashboard
* Version: 7.18.8 (react-router-dom), compiled into build/admin-dashboard.js
* Source: https://github.com/remix-run/react-router
* License: MIT

= Immer =
* Used for: updating block settings in the editor
* Version: 11.2.26, compiled into the blocks' editor scripts
* Source: https://github.com/immerjs/immer
* License: MIT
