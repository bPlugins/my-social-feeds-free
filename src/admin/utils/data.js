import { __ } from '@wordpress/i18n';

import { pinterest, tiktok, twitter } from '../../utils/icons';
import { elementorTabIcon, gutenbergTabIcon, phpTabIcon, shortcodeTabIcon } from './icons';

const slug = 'my-social-feeds';

export const dashboardInfo = (info) => {
    const { version, adminUrl, logo, thumbnail } = info;

    return {
        name: __('My Social Feeds', 'my-social-feeds'),
        displayName: __('My Social Feeds – Social Media Feed Embedder', 'my-social-feeds'),
        description: __('Embed Instagram, TikTok, Pinterest, and Twitter feeds easily using Gutenberg blocks.', 'my-social-feeds'),
        slug,
        version,
        displayOurPlugins: true,
        media: {
            logo, // shipped in public/images/, URLs come from PHP
            thumbnail,
            video: 'https://www.youtube.com/watch?v=9zLjvdAV60A', // a link that opens in a new tab, not an embed
            isYoutube: false
        },
        pages: {
            org: `https://wordpress.org/plugins/${slug}/`,
            docs: `https://bplugins.com/docs/${slug}/`,
            pricing: `https://bplugins.com/products/${slug}/pricing/`,
        },
        freemius: {
            product_id: 16150,
            plan_id: 27386,
            public_key: 'pk_5a1e06dcd48a4bcb7184e0d809e08'
        },
        adminUrl,
        startButton: {
            label: __('Start Now', 'my-social-feeds'),
            url: `${adminUrl}post-new.php?post_type=msfbp`
        }
    }
}

// Functions, so the texts are translated when the dashboard renders.
export const demoInfo = () => ({
    allInOneLabel: __('See All Demos', 'my-social-feeds'),
    allInOneLink: `https://bplugins.com/products/${slug}/#demos`,
    demos: [
        {
            icon: tiktok('#000'),
            title: __('TikTok Feed', 'my-social-feeds'),
            children: [
                {
                    title: __('Default', 'my-social-feeds'),
                    url: 'https://wptiktokfeed.com/demo/default/',
                },
                {
                    title: __('Card (Pro)', 'my-social-feeds'),
                    url: 'https://wptiktokfeed.com/demo/card/',
                },
                {
                    title: __('Compact (Pro)', 'my-social-feeds'),
                    url: 'https://wptiktokfeed.com/demo/compact/',
                },
                {
                    title: __('Only Videos', 'my-social-feeds'),
                    url: 'https://wptiktokfeed.com/demo/only-videos/',
                },
                {
                    title: __('Column', 'my-social-feeds'),
                    url: 'https://wptiktokfeed.com/demo/column/',
                },
                {
                    title: __('Load 5 Videos', 'my-social-feeds'),
                    url: 'https://wptiktokfeed.com/demo/load-5-video/',
                },
                {
                    title: __('Default Profile Slider Horizontal (Pro)', 'my-social-feeds'),
                    url: 'https://wptiktokfeed.com/demo/default-profile-slider-horizontal/',
                },
                {
                    title: __('Default Profile Slider Landscape (Pro)', 'my-social-feeds'),
                    url: 'https://wptiktokfeed.com/demo/default-profile-slider-landscape/',
                },
                {
                    title: __('Default Profile Slider Square (Pro)', 'my-social-feeds'),
                    url: 'https://wptiktokfeed.com/demo/default-profile-slider-square/',
                },
                {
                    title: __('Default Profile Slider Vertical (Pro)', 'my-social-feeds'),
                    url: 'https://wptiktokfeed.com/demo/default-profile-slider-vertical/',
                },
                {
                    title: __('Horizontal Profile Default Center', 'my-social-feeds'),
                    url: 'https://wptiktokfeed.com/demo/horizontal-profile-default-center/',
                },
                {
                    title: __('Landscape Profile Default Center', 'my-social-feeds'),
                    url: 'https://wptiktokfeed.com/demo/landscape-profile-default-center/',
                },
                {
                    title: __('Portrait Profile Default Center', 'my-social-feeds'),
                    url: 'https://wptiktokfeed.com/demo/portrait-profile-default-center/',
                },
                {
                    title: __('Profile Default Center', 'my-social-feeds'),
                    url: 'https://wptiktokfeed.com/demo/profile-default-center/',
                },
                {
                    title: __('Profile Masonry (Pro)', 'my-social-feeds'),
                    url: 'https://wptiktokfeed.com/demo/profile-masonry/',
                },

                {
                    title: __('Vertical Profile Default Center', 'my-social-feeds'),
                    url: 'https://wptiktokfeed.com/demo/vertical-profile-default-center/',
                },
            ]
        },
        {
            icon: pinterest('#000'),
            title: __('Pinterest Feed', 'my-social-feeds'),
            children: [
                {
                    title: __('Default', 'my-social-feeds'),
                    url: 'https://bblockswp.com/demo/b-pinterest-default',
                },
                {
                    title: __('Only Pins', 'my-social-feeds'),
                    url: 'https://bblockswp.com/demo/only-pins',
                },
                {
                    title: __('Only Profiles', 'my-social-feeds'),
                    url: 'https://bblockswp.com/demo/only-profiles',
                },
                {
                    title: __('Masonry (Pro)', 'my-social-feeds'),
                    url: 'https://bblockswp.com/demo/masonry',
                },
                {
                    title: __('Slider (Pro)', 'my-social-feeds'),
                    url: 'https://bblockswp.com/demo/b-pinterest-slider/',
                },
                {
                    title: __('Default Landscape', 'my-social-feeds'),
                    url: 'https://bblockswp.com/demo/b-pinterest-default-landscape/',
                },
                {
                    title: __('Default Horizontal', 'my-social-feeds'),
                    url: 'https://bblockswp.com/demo/b-pinterest-default-horizontal/',
                },
                {
                    title: __('Default Square', 'my-social-feeds'),
                    url: 'https://bblockswp.com/demo/b-pinterest-square/',
                },
                {
                    title: __('Default Vertical', 'my-social-feeds'),
                    url: 'https://bblockswp.com/demo/b-pinterest-default-vertical/',
                },
                {
                    title: __('Default Portrait', 'my-social-feeds'),
                    url: 'https://bblockswp.com/demo/b-pinterest-default-portrait/',
                },
            ]
        },
        {
            icon: twitter('#000'),
            title: __('Twitter Feed', 'my-social-feeds'),
            children: [
                {
                    title: __('Follow Button', 'my-social-feeds'),
                    url: 'https://bblockswp.com/demo/twitter-follow-button/',
                },
                {
                    title: __('Tweet Button', 'my-social-feeds'),
                    url: 'https://bblockswp.com/demo/twitter-tweet-button/',
                },
                {
                    title: __('Hashtag Button (Pro)', 'my-social-feeds'),
                    url: 'https://bblockswp.com/demo/twitter-has-tag-button/',
                },
                {
                    title: __('Single Video (Pro)', 'my-social-feeds'),
                    url: 'https://bblockswp.com/demo/single-demo/',
                },
                {
                    title: __('Single Post (Pro)', 'my-social-feeds'),
                    url: 'https://bblockswp.com/demo/twitter-single-post/',
                },
            ]
        },

    ]
})

// Plan data for the Pricing and Feature Comparison pages, bundled so the dashboard makes no request.
// Ids and prices copied from https://api.bplugins.com/wp-json/bpl/v1/products/16150 on 2026-12-22; refresh them when plans or prices change.
// The feature lists are written from what each plugin does (readme.txt): Free lists the free plugin, Pro adds only what Pro adds.
export const productInfo = () => ({
    "id": "16150",
    "plans": [
        {
            "id": "26943",
            "name": "free",
            "title": __("Free", "my-social-feeds"),
            "description": null,
            "features": [
                {
                    "title": __("Instagram: feed with columns, gaps, number of items and cache time", "my-social-feeds")
                },
                {
                    "title": __("Instagram: profile, caption styles, Follow and Load More buttons", "my-social-feeds")
                },
                {
                    "title": __("Instagram: image effects, colors, border and padding", "my-social-feeds")
                },
                {
                    "title": __("TikTok: connect accounts, profile and video feed", "my-social-feeds")
                },
                {
                    "title": __("TikTok: videos per page, columns, overlay counts and cover ratio", "my-social-feeds")
                },
                {
                    "title": __("TikTok: video popup with slider and thumbnails", "my-social-feeds")
                },
                {
                    "title": __("TikTok: typography, colors and Load More button", "my-social-feeds")
                },
                {
                    "title": __("Pinterest: profile and pins grid with columns, gaps and image ratio", "my-social-feeds")
                },
                {
                    "title": __("Pinterest: lightbox with info bar, zoom, slideshow and thumbnails", "my-social-feeds")
                },
                {
                    "title": __("Pinterest: overlay, border, typography and colors", "my-social-feeds")
                },
                {
                    "title": __("Twitter: timeline, Follow button and Tweet button", "my-social-feeds")
                },
                {
                    "title": __("Twitter: button icon size, typography, colors and padding", "my-social-feeds")
                }
            ]
        },
        {
            "id": "27386",
            "name": "pro",
            "title": __("Pro", "my-social-feeds"),
            "description": null,
            "pricing": [
                {
                    "licenses": 1,
                    "monthly": 3.99,
                    "annual": 35.88,
                    "lifetime": 99.99
                },
                {
                    "licenses": 3,
                    "monthly": 6.99,
                    "annual": 71.88,
                    "lifetime": 219.99
                },
                {
                    "licenses": null,
                    "monthly": 26.99,
                    "annual": 263.88,
                    "lifetime": 799.99
                }
            ],
            "features": [
                {
                    "title": __("Instagram: feed with columns, gaps, number of items and cache time", "my-social-feeds")
                },
                {
                    "title": __("Instagram: profile, caption styles, Follow and Load More buttons", "my-social-feeds")
                },
                {
                    "title": __("Instagram: image effects, colors, border and padding", "my-social-feeds")
                },
                {
                    "title": __("TikTok: connect accounts, profile and video feed", "my-social-feeds")
                },
                {
                    "title": __("TikTok: videos per page, columns, overlay counts and cover ratio", "my-social-feeds")
                },
                {
                    "title": __("TikTok: video popup with slider and thumbnails", "my-social-feeds")
                },
                {
                    "title": __("TikTok: typography, colors and Load More button", "my-social-feeds")
                },
                {
                    "title": __("Pinterest: profile and pins grid with columns, gaps and image ratio", "my-social-feeds")
                },
                {
                    "title": __("Pinterest: lightbox with info bar, zoom, slideshow and thumbnails", "my-social-feeds")
                },
                {
                    "title": __("Pinterest: overlay, border, typography and colors", "my-social-feeds")
                },
                {
                    "title": __("Twitter: timeline, Follow button and Tweet button", "my-social-feeds")
                },
                {
                    "title": __("Twitter: button icon size, typography, colors and padding", "my-social-feeds")
                },
                {
                    "title": __("Instagram: posts in a popup, with its own profile photo size", "my-social-feeds")
                },
                {
                    "title": __("Instagram: name and biography in the profile area", "my-social-feeds")
                },
                {
                    "title": __("Instagram: remove caption hashtags and set the caption length", "my-social-feeds")
                },
                {
                    "title": __("TikTok: card and compact profile layouts", "my-social-feeds")
                },
                {
                    "title": __("TikTok: slider and masonry video layouts", "my-social-feeds")
                },
                {
                    "title": __("TikTok: details panel in the video popup and a View on TikTok button", "my-social-feeds")
                },
                {
                    "title": __("TikTok: cache time control", "my-social-feeds")
                },
                {
                    "title": __("Pinterest: masonry, carousel and justified layouts", "my-social-feeds")
                },
                {
                    "title": __("Pinterest: lightbox actual size, rotate and flip buttons", "my-social-feeds")
                },
                {
                    "title": __("Twitter: post, video and hashtag feed types", "my-social-feeds")
                },
                {
                    "title": __("Twitter block: show or hide the timeline header and footer, and choose its language", "my-social-feeds")
                },
                {
                    "title": __("Twitter: X icon for the buttons", "my-social-feeds")
                }
            ]
        }
    ]
});

export const pricingInfo = () => ({
    pluginId: 16150,
    planId: 27386,
    licenses: [
        1,
        3,
        null
    ],
    button: {
        label: __('Buy Now ➜', 'my-social-feeds')
    },
    featured: {
        selected: 3, // choose from licenses item
    }
})

// bpl-tools' GettingStarted prints a step's body as HTML. The (translated) text is escaped here and only bare <strong> and
// <code> tags are kept, so a translation cannot add other markup.
const stepHtml = text => String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/&lt;(\/?)(strong|code)&gt;/g, '<$1$2>');

export const welcomeInfo = (adminUrl) => ({
    keywords: ['TikTok', 'Instagram', 'Pinterest', 'Twitter'],
    keywordsLabel: __('Feeds', 'my-social-feeds'),
    gettingStarted: {
        tabs: [
            {
                key: 'gutenberg',
                label: __('Gutenberg', 'my-social-feeds'),
                icon: gutenbergTabIcon,
                steps: [
                    {
                        num: 1,
                        title: __('Open the Block Editor', 'my-social-feeds'),
                        body: stepHtml(__('Create a new post or page — or edit an existing one. Click the <strong>+</strong> inserter in the top-left, or just type <strong>/</strong> followed by a network name such as <strong>/tiktok</strong> or <strong>/instagram</strong> to drop in a feed block.', 'my-social-feeds')),
                        link: { url: `${adminUrl}post-new.php`, label: __('Open Editor', 'my-social-feeds') }
                    },
                    {
                        num: 2,
                        title: __('Pick a Network & Connect', 'my-social-feeds'),
                        body: stepHtml(__('Choose your platform below — <strong>TikTok</strong>, <strong>Instagram</strong>, <strong>Pinterest</strong>, or <strong>Twitter</strong> — then connect your account or paste your source right inside the block.', 'my-social-feeds'))
                    },
                    {
                        num: 3,
                        title: __('Customize & Publish', 'my-social-feeds'),
                        body: stepHtml(__('Fine-tune the layout, columns, and colors from the block settings sidebar, then hit <strong>Publish</strong> — your feed goes live instantly. 🎉', 'my-social-feeds'))
                    }
                ]
            },
            {
                key: 'shortcode',
                label: __('ShortCode', 'my-social-feeds'),
                icon: shortcodeTabIcon,
                steps: [
                    {
                        num: 1,
                        title: __('Create a New Feed', 'my-social-feeds'),
                        body: stepHtml(__('Go to <strong>My Social Feeds › Add New</strong> to create a reusable feed you can embed anywhere with a single shortcode.', 'my-social-feeds')),
                        link: { url: `${adminUrl}post-new.php?post_type=msfbp`, label: __('Add New Feed', 'my-social-feeds') }
                    },
                    {
                        num: 2,
                        title: __('Build Your Feed', 'my-social-feeds'),
                        body: stepHtml(__('Pick your network (<strong>TikTok</strong>, <strong>Instagram</strong>, <strong>Pinterest</strong>, or <strong>Twitter</strong>), connect your account, and style the feed to match your site.', 'my-social-feeds'))
                    },
                    {
                        num: 3,
                        title: __('Publish & Copy the Shortcode', 'my-social-feeds'),
                        body: stepHtml(__('Click <strong>Publish</strong>, then open the <strong>My Social Feeds</strong> list. Click the value in the <strong>ShortCode</strong> column — e.g. <code>[msfbp-social-feeds id=2460]</code> — to copy it to your clipboard.', 'my-social-feeds')),
                        link: { url: `${adminUrl}edit.php?post_type=msfbp`, label: __('All Feeds', 'my-social-feeds') }
                    },
                    {
                        num: 4,
                        title: __('Paste Anywhere', 'my-social-feeds'),
                        body: stepHtml(__('Drop the shortcode into any post, page, widget area, or a <strong>Shortcode</strong> block — your feed renders instantly on the front end.', 'my-social-feeds'))
                    }
                ]
            },
            {
                key: 'elementor',
                label: __('Elementor', 'my-social-feeds'),
                icon: elementorTabIcon,
                steps: [
                    {
                        num: 1,
                        title: __('Create a Feed Shortcode', 'my-social-feeds'),
                        body: stepHtml(__('Go to <strong>My Social Feeds › Add New</strong>, build and customize your feed, then <strong>Publish</strong>. Copy its shortcode from the <strong>My Social Feeds</strong> list.', 'my-social-feeds')),
                        link: { url: `${adminUrl}post-new.php?post_type=msfbp`, label: __('Add New Feed', 'my-social-feeds') }
                    },
                    {
                        num: 2,
                        title: __('Add the Shortcode Widget', 'my-social-feeds'),
                        body: stepHtml(__('Edit any page with Elementor, search for the <strong>Shortcode</strong> widget, and drag it onto the canvas where you want the feed to appear.', 'my-social-feeds'))
                    },
                    {
                        num: 3,
                        title: __('Paste & Preview', 'my-social-feeds'),
                        body: stepHtml(__('Paste your shortcode — e.g. <code>[msfbp-social-feeds id=2460]</code> — into the widget’s <strong>Shortcode</strong> field. Elementor renders a live preview right away.', 'my-social-feeds'))
                    }
                ]
            },
            {
                key: 'php',
                label: __('Theme / PHP', 'my-social-feeds'),
                icon: phpTabIcon,
                steps: [
                    {
                        num: 1,
                        title: __('Create a Feed Shortcode', 'my-social-feeds'),
                        body: stepHtml(__('Go to <strong>My Social Feeds › Add New</strong>, build and customize your feed, then <strong>Publish</strong>. Copy its shortcode from the <strong>My Social Feeds</strong> list.', 'my-social-feeds')),
                        link: { url: `${adminUrl}post-new.php?post_type=msfbp`, label: __('Add New Feed', 'my-social-feeds') }
                    },
                    {
                        num: 2,
                        title: __('Open Your Theme Template', 'my-social-feeds'),
                        body: stepHtml(__('Open the template file where the feed should appear — for example <code>single.php</code>, <code>page.php</code>, or a custom template part.', 'my-social-feeds'))
                    },
                    {
                        num: 3,
                        title: __('Render with do_shortcode()', 'my-social-feeds'),
                        body: stepHtml(__('Add <code><?php echo do_shortcode( \'[msfbp-social-feeds id=2460]\' ); ?></code> to your template (swap in your feed’s ID) to output the feed on the front end.', 'my-social-feeds'))
                    }
                ]
            }
        ]
    },

    changelogsLimit: 6,
    changelogsReadMoreLabel: __('View More Changelogs', 'my-social-feeds'),
    changelogs: [
        {
            version: '1.0.16 - 2 January, 2027',
            type: 'security',
            list: [
                'Fixed: A second copy of the plugin in another folder no longer stops the whole site when both are active (the main class now loads from its own file).',
                'Fixed: When version 1.0.8 or older is still active in another folder, a newly activated copy no longer switches itself off.',
                'Security: Each feed on a page gets its own id when it starts, so a hand-typed feed box with another element\'s id can no longer restyle other parts of the page. Own CSS should use the block\'s class, not its id.',
                'Fixed: Instagram captions in the Bottom style now show their saved background colour (posts that use this style will show it after the update).',
                'Fixed: A TikTok block keeps its saved account when an administrator opens it while no account is connected; the editor still asks to connect one.',
                'Fixed: The X Follow and Tweet buttons are real links, so the Tab key reaches them.',
                'Removed: Unused editor styles and Load More link styles, the unused Google Fonts code, and the editor note about a Google Fonts setting this plugin does not have.'
            ]
        },
        {
            version: '1.0.15 - 2 January, 2027 (not released on WordPress.org)',
            type: 'fix',
            list: [
                'Fixed: TikTok and Pinterest popups open when a speed plugin defers or delays scripts: the feed scripts now load after the lightbox and the page data.',
                'Fixed: Editors, Authors and Contributors see all TikTok block settings again; only the account list stays for administrators.',
                'Fixed: A Pinterest board is signed and cached exactly as it is written, so another spelling can no longer store an error for it.',
                'Changed: The update searches the posts only on sites that have Feeds for TikTok accounts.',
                'Changed: Wording ("Overlay", "Portrait", the TikTok block description) and a demo link that now uses https.'
            ]
        },
        {
            version: '1.0.14 - 1 January, 2027 (not released on WordPress.org)',
            type: 'security',
            list: [
                'Security: TikTok accounts connected in Feeds for TikTok are used only after an admin clicks Import accounts in My Social Feeds; until then nothing is sent to bPlugins for them. Sites that used My Social Feeds before keep their accounts without a click.',
                'Security: Feed posts can be read through the REST API only by users who may edit them.',
                'Security: Clear Cache works only for a connected TikTok account, and now also clears the pages behind Load More.',
                'Security: Errors shown to visitors no longer hold server details, and a very long text in a setting no longer empties the feed.',
                'Fixed: The Instagram and TikTok blocks no longer crash in the editor for Editors, Authors and Contributors, and the saved TikTok account is kept.',
                'Fixed: The feed blocks can be used on the Widgets screen.',
                'Fixed: TikTok and Pinterest feeds load on pages served from a page cache older than a day, and all feeds load when a speed plugin delays scripts.',
                'Fixed: Pinterest errors no longer show an empty profile or a loading sign that never ends.',
                'Fixed: Captions, names and bios with "<3", "&" or "%20" show as written.',
                'Fixed: Deleting a second copy of the plugin no longer stops with an error and keeps the data the active copy uses.',
                'Fixed: The X timeline fits narrow screens, and Instagram\'s Load More button stays hidden when it is turned off.',
                'Changed: The default button texts (Load More, Follow On Instagram, share and the Tweet text) are shown in the site\'s language, and the remaining dashboard and server texts can be translated.',
                'Changed: After an update browsers load the blocks\' new styles and scripts. Each TikTok video tile is named by its description for screen readers.',
                'Removed: The TikTok "Icon" setting, which had no effect (the overlay\'s Icon size stays), and unused code.'
            ]
        },
        {
            version: '1.0.13 - 1 January, 2027 (not released on WordPress.org)',
            type: 'security',
            list: [
                'Security: Updated bpl-tools to its final 3.2.1 code. Its sanitizers also check SVG icons, HTML and CSS values more strictly, and the colour controls clean the colours they show.',
                'Changed: The build names the bpl-tools commit it was made from, instead of the tag, because the v3.2.1 tag was moved to newer code after 1.0.12 was built.',
                'Changed: The Feature Comparison page no longer lists future updates as a Pro benefit: the free plugin gets every update from WordPress.org.',
                'Fixed: Font sizes in other units (pt, ch, clamp(), var()) and font names with an apostrophe or brackets keep working in the block styles.'
            ]
        },
        {
            version: '1.0.12 - 29 December, 2026 (not released on WordPress.org)',
            type: 'security',
            list: [
                'Security: Text in a block setting that looks like a shortcode, such as [gallery], no longer breaks the feed on the page.',
                'Security: Style values with an unclosed bracket or quote are left out, so they cannot cut off the rest of the block\'s styles.',
                'Security: Instagram captions are cached as plain text, and a TikTok profile picture is used only when TikTok sends a web address.',
                'Security: The Getting Started steps in the dashboard keep only bold and code formatting, whatever a translation holds.',
                'Changed: Every Peekbox lightbox style applies only inside the lightbox, so no element in a post can take its layout.',
                'Changed: The Instagram block\'s Help panel is the same as the TikTok block\'s, and its editor no longer loads the wp-api script: accounts of the older Instagram Feed plugin are read from this plugin\'s own feed request.',
                'Changed: Server messages and the Twitter timeline title can be translated.',
                'Removed: Unused icons, an unused file download in the SVG sanitizer and unused editor styles, from the dashboard and editor scripts.'
            ]
        },
        {
            version: '1.0.11 - 28 December, 2026 (not released on WordPress.org)',
            type: 'security',
            list: [
                'Security: Instagram blocks save only the id of a dashboard token, not the token, so the token is no longer in the post. Blocks saved before keep working; choose the account again to remove the token from the post.',
                'Security: Pages print only the user ID of accounts saved by the older Instagram Feed plugin, never their tokens.',
                'Security: A feed reference or a Pinterest board signature is made only for a token or board the site uses, never for a block rendered by a REST request or a preview, so these cannot add cache entries.',
                'Security: Instagram, TikTok and Pinterest answers are cached with only the fields the feeds show, each cleaned. Instagram comments are no longer requested. Older caches are removed on update.',
                'Security: Saved alignments are checked, block settings are printed so that no saved text can break them, a feed whose settings cannot be read is skipped instead of stopping the other feeds, and profile and post links are used only when they are http(s) addresses.',
                'Security: A background image address that could break the block\'s CSS is left out. The TikTok sign-in only accepts tokens and account IDs of the expected form, and the Instagram accounts page only accepts tokens of the expected form.',
                'Security: The build\'s asset files exit when opened directly.',
                'Changed: The Twitter timeline asks X not to personalise it for visitors (dnt=true).',
                'Changed: The Peekbox lightbox styles apply only to its dialog, so a link or text with the class peekbox no longer covers the page. Each feed on a page has its own ids.',
                'Fixed: The TikTok block\'s Help panel links to this plugin\'s documentation and reviews.',
                'Changed: The remaining texts of the block chooser, the shortcode box, the Pinterest and Twitter blocks and the dashboard can be translated.',
                'Removed: Unused icons and styles, and an unused SVG sanitizer, from the block scripts.',
                'Update: bpl-tools 3.2.1, the edition for WordPress.org plugins, which holds no Pro code.'
            ]
        },
        {
            version: '1.0.10 - 22 December, 2026 (not released on WordPress.org)',
            type: 'security',
            list: [
                'Security: Style values saved in blocks are checked before they are printed; values such as url() are dropped.',
                'Security: The Instagram cache request checks a nonce, Instagram tokens are sent in the request body instead of the address, and TikTok tokens no longer stay in the address bar after connecting an account.',
                'Security: The feed shortcode prints only the feed block of a feed post, whatever else the post holds.',
                'Changed: Other blocks can be added to a feed post; the shortcode still shows only its feed.',
                'Security: The Twitter button padding and the TikTok icon colour are checked like the other style values, and the colour controls in the editor show only valid colours.',
                'Security: The Instagram and Pinterest previews in the editor no longer store a cache entry for an account or board the site does not use; only feeds shown on the site are cached.',
                'Changed: A feed\'s data-attributes in the page hold only the settings the free feed uses; Pro-only settings saved in a block stay in the post.',
                'Changed: The free version has no Pro features: Pro-only layouts and options were removed from the blocks, and old [pinterest id] feeds saved as masonry, carousel or justified show as a grid. Saved settings are kept.',
                'Changed: The block settings show one "More options in My Social Feeds Pro" link instead of Pro panels.',
                'Changed: My Social Feeds no longer deactivates Easy Twitter Feeds, Feeds for TikTok or Feeds for Pinterest. While one of them is active, its block is used and a notice explains how to switch.',
                'Changed: Google Fonts are no longer loaded; the theme\'s font is used. The dashboard loads nothing from other sites: prices are included, and demos and the video open in a new tab.',
                'Changed: Stored names and requests now use the msfbp prefix. TikTok accounts are copied to the new option on update.',
                'Removed: The opt-in screen (Freemius Lite) and the Black Friday notices. Their stored data is removed on update.',
                'Fixed: TikTok loads a video\'s player only when it is opened, old TikTok blocks without a chosen account show the first account to visitors, opening the editor no longer clears the TikTok cache, and a failing token renewal is retried every 15 minutes instead of on every page.',
                'Fixed: Broken documentation, review and demo links, and the TikTok block icon.',
                'Fixed: Pages with a TikTok or Pinterest feed no longer load the block editor\'s components and their CSS, and the blocks\' CSS no longer styles anything outside them.',
                'Fixed: A failed Instagram or TikTok request is cached for a few minutes, so an unreachable service is not called on every page view.',
                'Fixed: The blocks\' editor CSS no longer changes the editor itself or other blocks.',
                'Fixed: The dashboard\'s Our Plugins tab works on WordPress 6.5 and shows which plugins are installed.',
                'Fixed: The Typography setting of the Instagram Load More button is saved; before, a change in the editor was lost.',
                'Changed: The class names and ids of the feeds, the editor and the dashboard now start with msfbp- (for example .galleryItem is now .msfbp-gallery-item, .feedItem is .msfbp-feed-item and .caption is .msfbp-caption). If your theme has custom CSS for the feeds, update it to the new names. Saved blocks and their settings are not changed.',
                'Changed: All texts, including the shared controls, use the my-social-feeds text domain, so the whole plugin can be translated.',
                'Update: Immer 11.2.26.',
                'Removed: Unused editor and dashboard styles (bpl-tools and WordPress component rules no control uses) and unused Instagram editor code.',
                'Changed: The build takes every package bpl-tools imports from this plugin, at pinned versions, so it is the same on every machine.',
                'Added: A "Clear feed cache" button on the Instagram accounts page.',
                'Changed: Requires PHP 7.4. Tested up to WordPress 7.2.'
            ]
        },
        {
            version: '1.0.9 - 21 December, 2026 (not released on WordPress.org)',
            type: 'security',
            list: [
                'Security: The Instagram access token is no longer printed in the page. Feeds load through the site\'s server, which keeps the token and caches the result.',
                'Security: Pinterest board requests are signed and cached on the server. TikTok video requests are limited to 20 per page.',
                'New: The shortcodes of the separate plugins, [etf id], [timeline], [follow_button] and [pinterest id], keep working after those plugins are deactivated.',
                'Changed: The lightbox now uses Peekbox (MIT) instead of Fancybox.',
                'Changed: All block and lightbox texts can be translated.'
            ]
        },
        {
            version: '1.0.6 - 10 June, 2026',
            type: 'new',
            list: [
                'New: The text of the Follow and Load More buttons can be changed.',
                'New: Redesigned the Copy Shortcode button, with clear Copy and Copied! states.',
                'Improvement: Shortcode copy also works on HTTP and localhost sites.'
            ]
        },
        {
            version: '1.0.5 - 24 April, 2026',
            type: 'security',
            list: [
                'Security: Fixed the issues reported by Wordfence.',
            ]
        },
        {
            version: '1.0.4 - 18 April, 2026',
            type: 'security',
            list: [
                'Security Fix: Resolved a Wordfence-identified Missing Authorization vulnerability to prevent unauthenticated access.',
            ]
        },
        {
            version: '1.0.3 - 11 April, 2026',
            type: 'new',
            list: [
                'New: A new dashboard.',
            ]
        },
        {
            version: '1.0.2 - 5 Feb, 2026',
            type: 'new',
            list: [
                'New: Three new Gutenberg blocks: TikTok Feeds, Pinterest Pins and Twitter.',
            ]
        },
        {
            version: '1.0.1 - 24 Nov, 2025',
            type: 'new',
            list: [
                'New: Dashboard added.',
            ]
        }
    ]
})