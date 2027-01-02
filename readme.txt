=== My Social Feeds – Social Media Feed Embedder ===
Contributors: bplugins, abuhayat, farazi1, btechnologies
Donate link: https://www.buymeacoffee.com/abuhayat
Tags: block, instagram feed, tiktok feed, pinterest feed, twitter feed
Requires at least: 6.5
Tested up to: 7.2
Stable tag: 1.0.16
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
- Twitter block: show or hide the timeline header and footer, and choose its language.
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

= 1.0.16 - 2 January, 2027 =
* Fixed: A second copy of the plugin in another folder no longer stops the whole site when both are active (the main class now loads from its own file).
* Fixed: When version 1.0.8 or older is still active in another folder, a newly activated copy no longer switches itself off.
* Security: Each feed on a page gets its own id when it starts, so a hand-typed feed box with another element's id can no longer restyle other parts of the page. Own CSS should use the block's class, not its id.
* Fixed: Instagram captions in the Bottom style now show their saved background colour (posts that use this style will show it after the update).
* Fixed: A TikTok block keeps its saved account when an administrator opens it while no account is connected; the editor still asks to connect one.
* Fixed: The X Follow and Tweet buttons are real links, so the Tab key reaches them.
* Removed: Unused editor styles and Load More link styles, the unused Google Fonts code, and the editor note about a Google Fonts setting this plugin does not have.

= 1.0.15 - 2 January, 2027 (not released on WordPress.org) =
* Fixed: TikTok and Pinterest popups open when a speed plugin defers or delays scripts: the feed scripts now load after the lightbox and the page data.
* Fixed: Editors, Authors and Contributors see all TikTok block settings again; only the account list stays for administrators.
* Fixed: A Pinterest board is signed and cached exactly as it is written, so another spelling can no longer store an error for it.
* Changed: The update searches the posts only on sites that have Feeds for TikTok accounts.
* Changed: Wording ("Overlay", "Portrait", the TikTok block description) and a demo link that now uses https.

= 1.0.14 - 1 January, 2027 (not released on WordPress.org) =
* Security: TikTok accounts connected in Feeds for TikTok are used only after an admin clicks Import accounts in My Social Feeds; until then nothing is sent to bPlugins for them. Sites that used My Social Feeds before keep their accounts without a click.
* Security: Feed posts can be read through the REST API only by users who may edit them.
* Security: Clear Cache works only for a connected TikTok account, and now also clears the pages behind Load More.
* Security: Errors shown to visitors no longer hold server details, and a very long text in a setting no longer empties the feed.
* Fixed: The Instagram and TikTok blocks no longer crash in the editor for Editors, Authors and Contributors, and the saved TikTok account is kept.
* Fixed: The feed blocks can be used on the Widgets screen.
* Fixed: TikTok and Pinterest feeds load on pages served from a page cache older than a day, and all feeds load when a speed plugin delays scripts.
* Fixed: Pinterest errors no longer show an empty profile or a loading sign that never ends.
* Fixed: Captions, names and bios with "<3", "&" or "%20" show as written.
* Fixed: Deleting a second copy of the plugin no longer stops with an error and keeps the data the active copy uses.
* Fixed: The X timeline fits narrow screens, and Instagram's Load More button stays hidden when it is turned off.
* Changed: The default button texts (Load More, Follow On Instagram, share and the Tweet text) are shown in the site's language, and the remaining dashboard and server texts can be translated.
* Changed: After an update browsers load the blocks' new styles and scripts. Each TikTok video tile is named by its description for screen readers.
* Removed: The TikTok "Icon" setting, which had no effect (the overlay's Icon size stays), and unused code.

= 1.0.13 - 1 January, 2027 (not released on WordPress.org) =
* Security: Updated bpl-tools to its final 3.2.1 code. Its sanitizers also check SVG icons, HTML and CSS values more strictly, and the colour controls clean the colours they show.
* Changed: The build names the bpl-tools commit it was made from, instead of the tag, because the v3.2.1 tag was moved to newer code after 1.0.12 was built.
* Changed: The Feature Comparison page no longer lists future updates as a Pro benefit: the free plugin gets every update from WordPress.org.
* Fixed: Font sizes in other units (pt, ch, clamp(), var()) and font names with an apostrophe or brackets keep working in the block styles.

= 1.0.12 - 29 December, 2026 (not released on WordPress.org) =
* Security: Text in a block setting that looks like a shortcode, such as [gallery], no longer breaks the feed on the page.
* Security: Style values with an unclosed bracket or quote are left out, so they cannot cut off the rest of the block's styles.
* Security: Instagram captions are cached as plain text, and a TikTok profile picture is used only when TikTok sends a web address.
* Security: The Getting Started steps in the dashboard keep only bold and code formatting, whatever a translation holds.
* Changed: Every Peekbox lightbox style applies only inside the lightbox, so no element in a post can take its layout.
* Changed: The Instagram block's Help panel is the same as the TikTok block's, and its editor no longer loads the wp-api script: accounts of the older Instagram Feed plugin are read from this plugin's own feed request.
* Changed: Server messages and the Twitter timeline title can be translated.
* Removed: Unused icons, an unused file download in the SVG sanitizer and unused editor styles, from the dashboard and editor scripts.

= 1.0.11 - 28 December, 2026 (not released on WordPress.org) =
* Security: Instagram blocks save only the id of a dashboard token, not the token, so the token is no longer in the post. Blocks saved before keep working; choose the account again to remove the token from the post.
* Security: Pages print only the user ID of accounts saved by the older Instagram Feed plugin, never their tokens.
* Security: A feed reference or a Pinterest board signature is made only for a token or board the site uses, never for a block rendered by a REST request or a preview, so these cannot add cache entries.
* Security: Instagram, TikTok and Pinterest answers are cached with only the fields the feeds show, each cleaned. Instagram comments are no longer requested. Older caches are removed on update.
* Security: Saved alignments are checked, block settings are printed so that no saved text can break them, a feed whose settings cannot be read is skipped instead of stopping the other feeds, and profile and post links are used only when they are http(s) addresses.
* Security: A background image address that could break the block's CSS is left out. The TikTok sign-in only accepts tokens and account IDs of the expected form, and the Instagram accounts page only accepts tokens of the expected form.
* Security: The build's asset files exit when opened directly.
* Changed: The Twitter timeline asks X not to personalise it for visitors (dnt=true).
* Changed: The Peekbox lightbox styles apply only to its dialog, so a link or text with the class peekbox no longer covers the page. Each feed on a page has its own ids.
* Fixed: The TikTok block's Help panel links to this plugin's documentation and reviews.
* Changed: The remaining texts of the block chooser, the shortcode box, the Pinterest and Twitter blocks and the dashboard can be translated.
* Removed: Unused icons and styles, and an unused SVG sanitizer, from the block scripts.
* Update: bpl-tools 3.2.1, the edition for WordPress.org plugins, which holds no Pro code.

= 1.0.10 - 22 December, 2026 (not released on WordPress.org) =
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

= 1.0.9 - 21 December, 2026 (not released on WordPress.org) =
* Security: The Instagram access token is no longer printed in the page. Feeds load through the site's server, which keeps the token and caches the result.
* Security: Pinterest board requests are signed and cached on the server. TikTok video requests are limited to 20 per page and only accept "Load More" positions that came from TikTok.
* New: The shortcodes of the separate plugins, [etf id], [timeline], [follow_button] and [pinterest id], keep working after those plugins are deactivated.
* Changed: The lightbox now uses Peekbox (MIT) instead of Fancybox. The Pinterest toolbar settings you saved are kept.
* Changed: All block and lightbox texts can be translated (text domain my-social-feeds).
* Update: Swiper 14.5.0, React Router 7.18.8, react-responsive-masonry 2.9.1, immer 11.2.15, Justified Gallery 3.8.1, Freemius Lite 2.3.2 and bpl-tools 3.1.2. (Since 1.0.10 Swiper, react-responsive-masonry and Justified Gallery are only in Pro, and Freemius Lite is removed.)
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

= 1.0.16 =
Security and editor fixes. After updating, clear your page cache. In Instagram blocks, choose the account again so the post no longer holds its token. TikTok accounts of Feeds for TikTok need one click on Import accounts.

== Source Code ==

You can find the source code, report bugs, and contribute to the development of this plugin on our GitHub repository:
[**My Social Feeds on GitHub**](https://github.com/bPlugins/my-social-feeds-free)

= Building from source =

The `build/` folder is compiled from `src/` with @wordpress/scripts. The source also imports shared components from bpl-tools, which must sit next to this plugin's folder with the name `bpl-tools`:

    plugins/
      bpl-tools/
      my-social-feeds/

1. Clone both repositories side by side, at the commits used for this release (this release: tag 1.0.16):
   `git clone --branch 1.0.16 https://github.com/bPlugins/my-social-feeds-free.git my-social-feeds`
   `git clone https://github.com/bPlugins/bpl-tools.git bpl-tools && git -C bpl-tools checkout 0d99103c0598e52a2886f89d9ed311cb5321bff5` (bpl-tools 3.2.1 as tagged on 31 December 2026; check out the commit, not the tag)
2. Install this plugin's dependencies: `cd my-social-feeds && npm ci`
3. Build: `npm run build` (or `npm run zip` to also make the plugin zip).

bpl-tools needs no `npm install`: every package its files import comes from this plugin's node_modules, at the versions this plugin's package-lock.json pins (webpack.config.js maps them), so the build is the same on every machine.

Tested with Node.js 22 and npm 10.

= Earlier releases =

Release 1.0.6 is tag 1.0.6: its files are identical to the release as first published on WordPress.org (its readme there was edited later). Releases 1.0.0–1.0.5, 1.0.7 and 1.0.8 were built before this repository was used for releases; their builds do not match a public commit (tag 1.0.8 holds the source of 1.0.8, not its exact build). 1.0.9, 1.0.10, 1.0.11, 1.0.12, 1.0.13, 1.0.14 and 1.0.15 were not released on WordPress.org (tag 1.0.11 was moved once before that and stays where it is; tag 1.0.12 was built with bpl-tools commit 93af000cb54068cdc6f34dc1281ecd9a879fc639, the first v3.2.1 tag). From 1.0.16 on, each release is made from the tag named above with bin/svn-release.sh, so it equals that tag, and a released version is changed only by releasing a new one.

== External services ==

My Social Feeds shows content from the social networks you choose, so it connects to them. Nothing is sent before you add a block or connect an account, also when Feeds for TikTok already has TikTok accounts: My Social Feeds uses those only after an admin clicks Import accounts. bPlugins receives your site's dashboard address, and the TikTok tokens pass through api.bplugins.com, only when an admin connects a TikTok account and when its token is renewed; bPlugins does not store them. No data about your visitors is sent to bPlugins.

= Instagram (Meta) =
* What and why: the profile and posts of the Instagram account you connect, to show its feed.
* Data sent: the account's access token, from your site's server to graph.instagram.com (graph.facebook.com for business accounts saved by the older Instagram Feed plugin). The token is never printed in your pages. Visitors' browsers load the post images from Instagram's servers and open posts on instagram.com.
* When: when a page with an Instagram block is shown and the cached feed has expired, and in the editor. Each page with an Instagram block also asks your site for the accounts saved by the older Instagram Feed plugin; only on sites that have such accounts does your server then request their profile and posts from Instagram (cached).
* Terms: https://help.instagram.com/581066165581870 · Privacy: https://privacycenter.instagram.com/policy

= TikTok =
* What and why: the profile and videos of the TikTok account you connect, to show its feed; the video player when a visitor opens a video.
* Data sent: the account's access token, from your site's server to open.tiktokapis.com. Visitors' browsers load the video covers from TikTok's servers and, only when they open a video, the player from www.tiktok.com.
* When: when an admin connects an account (its name and picture are read once), when a page with a TikTok block is shown and the cached feed has expired, in the editor, and when a visitor opens a video.
* Terms: https://www.tiktok.com/legal/terms-of-service · Privacy: https://www.tiktok.com/legal/privacy-policy

= TikTok sign-in through bPlugins =
* What and why: TikTok allows sign-in only from a registered address, so connecting an account goes through api.bplugins.com, which returns the TikTok tokens to your site. Expired tokens are renewed the same way.
* Data sent: when connecting, your dashboard's address to return to, with a one-time WordPress security code (nonce); api.bplugins.com receives the account's access and refresh tokens from TikTok and sends them back to that address in the URL's query string, so they can appear in your server's access log for that one request (the page then reloads without them). When renewing, the account's refresh token, from your site's server; the new tokens come back in the answer. bPlugins does not store the tokens or your site's address.
* When: only when an admin clicks Connect in My Social Feeds > Settings, and when a connected account's token expires (also for accounts an admin imported from Feeds for TikTok, and for accounts connected before an update; the renewal runs on the first page request after the token expires).
* Terms: https://bplugins.com/terms-of-service/ · Privacy: https://bplugins.com/privacy-policy/

= Pinterest =
* What and why: the profile and pins of the Pinterest user and board you enter, to show them.
* Data sent: the user and board name to api.pinterest.com, from your site's server for the block and from the visitor's browser for old [pinterest id] feeds. Visitors' browsers load the pin images from i.pinimg.com.
* When: when a page with a Pinterest block or [pinterest id] feed is shown and the cached data has expired, and in the editor.
* Terms: https://policy.pinterest.com/terms-of-service · Privacy: https://policy.pinterest.com/privacy-policy

= X (Twitter) =
* What and why: the X timeline, Follow button and Tweet button you add.
* Data sent: the visitor's browser loads the timeline from syndication.twitter.com (and platform.twitter.com for the [timeline] and [follow_button] shortcodes), with the username you entered. The block's timeline asks X not to use it to personalise content (dnt=true). The buttons open twitter.com only when clicked.
* When: when a page with a Twitter block or the [etf id], [timeline] or [follow_button] shortcode is shown, and in the editor.
* Terms: https://x.com/tos · Privacy: https://x.com/privacy

= Freemius checkout =
* What and why: buying My Social Feeds Pro. The Pricing and Feature Comparison pages of the dashboard use plan data bundled in the plugin and make no request.
* Data sent: nothing from your site. A "Buy" or "Get Pro" button opens checkout.freemius.com in a new tab, where you enter your details yourself.
* When: only when you click such a button.
* Terms: https://freemius.com/terms/ · Privacy: https://freemius.com/privacy/

= Links in the dashboard =
The dashboard's Demos, documentation, video and Our Plugins links open bplugins.com, wptiktokfeed.com, bblockswp.com, youtube.com, facebook.com, developers.facebook.com (how to get an Instagram token) and wordpress.org in a new tab, only when clicked. The dashboard's images are bundled with the plugin.

== Third-party Libraries ==

The images in public/images/ (plugin icon and dashboard illustration) are bPlugins' own work, released under the same license as the plugin (GPLv3 or later).

= Peekbox =
* Used for: Lightbox popup of the TikTok and Pinterest feeds
* Version: 1.1.1
* Source: https://github.com/bPlugins/peekbox (readable build shipped in public/vendor/peekbox/: peekbox.umd.js, and peekbox.css, from which the build writes build/peekbox.css with the root rules limited to Peekbox's dialog and the animation names prefixed)
* License: MIT
* License URI: https://opensource.org/licenses/MIT


= bpl-tools =
* Version: 3.2.1 (commit 0d99103c0598e52a2886f89d9ed311cb5321bff5), compiled into `build/`. See "Building from source".
* Source / GitHub: https://github.com/bPlugins/bpl-tools
* License: GPL-2.0-or-later – https://www.gnu.org/licenses/gpl-2.0.html
* Purpose: Shared utility library providing admin dashboard components and common Gutenberg editor controls.
* External Services: none in this plugin. Its dashboard uses the bundled-data components (PricingBase, FeatureCompareBase), so it requests nothing from bPlugins, Freemius or WordPress.org.
* Only the bpl-tools controls this plugin uses are compiled in. The drag-and-drop, code editor and multi-select controls are not used, so their packages (dnd kit, Ace, react-ace, select-pure) are not in the build; package.json lists them only so the build resolves bpl-tools' imports the same way on every machine.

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
