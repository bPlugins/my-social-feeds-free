import { pinterest, tiktok, twitter } from '../../utils/icons';
import { elementorTabIcon, gutenbergTabIcon, phpTabIcon, shortcodeTabIcon } from './icons';

const slug = 'my-social-feeds';

export const dashboardInfo = (info) => {
    const { version, adminUrl, logo, thumbnail } = info;

    return {
        name: 'My Social Feeds',
        displayName: 'My Social Feeds - Social Feeds Embedder',
        description: 'Embed Instagram, TikTok, Pinterest, and Twitter feeds easily using Gutenberg blocks.',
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
            label: 'Start Now',
            url: `${adminUrl}post-new.php?post_type=msfbp`
        }
    }
}

export const demoInfo = {
    allInOneLabel: 'See All Demos',
    allInOneLink: `https://bplugins.com/products/${slug}/#demos`,
    demos: [
        {
            icon: tiktok('#000'),
            title: 'TikTok Feed',
            children: [
                {
                    title: 'Default',
                    url: 'https://wptiktokfeed.com/demo/default/',
                },
                {
                    title: 'Card (Pro)',
                    url: 'https://wptiktokfeed.com/demo/card/',
                },
                {
                    title: 'Compact (Pro)',
                    url: 'https://wptiktokfeed.com/demo/compact/',
                },
                {
                    title: 'Only Videos',
                    url: 'https://wptiktokfeed.com/demo/only-videos/',
                },
                {
                    title: 'Column',
                    url: 'https://wptiktokfeed.com/demo/column/',
                },
                {
                    title: 'Load 5 Videos',
                    url: 'https://wptiktokfeed.com/demo/load-5-video/',
                },
                {
                    title: 'Default Profile Slider Horizontal (Pro)',
                    url: 'https://wptiktokfeed.com/demo/default-profile-slider-horizontal/',
                },
                {
                    title: 'Default Profile Slider Landscape (Pro)',
                    url: 'https://wptiktokfeed.com/demo/default-profile-slider-landscape/',
                },
                {
                    title: 'Default Profile Slider Square (Pro)',
                    url: 'https://wptiktokfeed.com/demo/default-profile-slider-square/',
                },
                {
                    title: 'Default Profile Slider Vertical (Pro)',
                    url: 'https://wptiktokfeed.com/demo/default-profile-slider-vertical/',
                },
                {
                    title: 'Horizontal Profile Default Center',
                    url: 'http://wptiktokfeed.com/demo/horizontal-profile-default-center/',
                },
                {
                    title: 'Landscape Profile Default Center',
                    url: 'https://wptiktokfeed.com/demo/landscape-profile-default-center/',
                },
                {
                    title: 'Portrait Profile Default Center',
                    url: 'https://wptiktokfeed.com/demo/portrait-profile-default-center/',
                },
                {
                    title: 'Profile Default Center',
                    url: 'https://wptiktokfeed.com/demo/profile-default-center/',
                },
                {
                    title: 'Profile Masonry (Pro)',
                    url: 'https://wptiktokfeed.com/demo/profile-masonry/',
                },

                {
                    title: 'Vertical Profile Default Center',
                    url: 'https://wptiktokfeed.com/demo/vertical-profile-default-center/',
                },
            ]
        },
        {
            icon: pinterest('#000'),
            title: 'Pinterest Feed',
            children: [
                {
                    title: 'Default',
                    url: 'https://bblockswp.com/demo/b-pinterest-default',
                },
                {
                    title: 'Only Pins',
                    url: 'https://bblockswp.com/demo/only-pins',
                },
                {
                    title: 'Only Profiles',
                    url: 'https://bblockswp.com/demo/only-profiles',
                },
                {
                    title: 'Masonry (Pro)',
                    url: 'https://bblockswp.com/demo/masonry',
                },
                {
                    title: 'Slider (Pro)',
                    url: 'https://bblockswp.com/demo/b-pinterest-slider/',
                },
                {
                    title: 'Default Landscape',
                    url: 'https://bblockswp.com/demo/b-pinterest-default-landscape/',
                },
                {
                    title: 'Default Horizontal',
                    url: 'https://bblockswp.com/demo/b-pinterest-default-horizontal/',
                },
                {
                    title: 'Default Square',
                    url: 'https://bblockswp.com/demo/b-pinterest-square/',
                },
                {
                    title: 'Default Vertical',
                    url: 'https://bblockswp.com/demo/b-pinterest-default-vertical/',
                },
                {
                    title: 'Default Portrait',
                    url: 'https://bblockswp.com/demo/b-pinterest-default-portrait/',
                },
            ]
        },
        {
            icon: twitter('#000'),
            title: 'Twitter Feed',
            children: [
                {
                    title: 'Follow Button',
                    url: 'https://bblockswp.com/demo/twitter-follow-button/',
                },
                {
                    title: 'Tweet Button',
                    url: 'https://bblockswp.com/demo/twitter-tweet-button/',
                },
                {
                    title: 'Hashtag Button (Pro)',
                    url: 'https://bblockswp.com/demo/twitter-has-tag-button/',
                },
                {
                    title: 'Single Video (Pro)',
                    url: 'https://bblockswp.com/demo/single-demo/',
                },
                {
                    title: 'Single Post (Pro)',
                    url: 'https://bblockswp.com/demo/twitter-single-post/',
                },
            ]
        },

    ]
}

// Plan data for the Pricing and Feature Comparison pages, bundled so the dashboard makes no request.
// Ids and prices copied from https://api.bplugins.com/wp-json/bpl/v1/products/16150 on 2026-12-22; refresh them when plans or prices change.
// The feature lists are written from what each plugin does (readme.txt): Free lists the free plugin, Pro adds only what Pro adds.
export const productInfo = {
    "id": "16150",
    "plans": [
        {
            "id": "26943",
            "name": "free",
            "title": "Free",
            "description": null,
            "features": [
                {
                    "title": "Instagram: feed with columns, gaps, number of items and cache time"
                },
                {
                    "title": "Instagram: profile, caption styles, Follow and Load More buttons"
                },
                {
                    "title": "Instagram: image effects, colors, border and padding"
                },
                {
                    "title": "TikTok: connect accounts, profile and video feed"
                },
                {
                    "title": "TikTok: videos per page, columns, overlay counts and cover ratio"
                },
                {
                    "title": "TikTok: video popup with slider and thumbnails"
                },
                {
                    "title": "TikTok: typography, colors and Load More button"
                },
                {
                    "title": "Pinterest: profile and pins grid with columns, gaps and image ratio"
                },
                {
                    "title": "Pinterest: lightbox with info bar, zoom, slideshow and thumbnails"
                },
                {
                    "title": "Pinterest: overlay, border, typography and colors"
                },
                {
                    "title": "Twitter: timeline, Follow button and Tweet button"
                },
                {
                    "title": "Twitter: button icon size, typography, colors and padding"
                }
            ]
        },
        {
            "id": "27386",
            "name": "pro",
            "title": "Pro",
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
                    "title": "Instagram: feed with columns, gaps, number of items and cache time"
                },
                {
                    "title": "Instagram: profile, caption styles, Follow and Load More buttons"
                },
                {
                    "title": "Instagram: image effects, colors, border and padding"
                },
                {
                    "title": "TikTok: connect accounts, profile and video feed"
                },
                {
                    "title": "TikTok: videos per page, columns, overlay counts and cover ratio"
                },
                {
                    "title": "TikTok: video popup with slider and thumbnails"
                },
                {
                    "title": "TikTok: typography, colors and Load More button"
                },
                {
                    "title": "Pinterest: profile and pins grid with columns, gaps and image ratio"
                },
                {
                    "title": "Pinterest: lightbox with info bar, zoom, slideshow and thumbnails"
                },
                {
                    "title": "Pinterest: overlay, border, typography and colors"
                },
                {
                    "title": "Twitter: timeline, Follow button and Tweet button"
                },
                {
                    "title": "Twitter: button icon size, typography, colors and padding"
                },
                {
                    "title": "Instagram: posts in a popup, with its own profile photo size"
                },
                {
                    "title": "Instagram: name and biography in the profile area"
                },
                {
                    "title": "Instagram: remove caption hashtags and set the caption length"
                },
                {
                    "title": "TikTok: card and compact profile layouts"
                },
                {
                    "title": "TikTok: slider and masonry video layouts"
                },
                {
                    "title": "TikTok: details panel in the video popup and a View on TikTok button"
                },
                {
                    "title": "TikTok: cache time control"
                },
                {
                    "title": "Pinterest: masonry, carousel and justified layouts"
                },
                {
                    "title": "Pinterest: lightbox actual size, rotate and flip buttons"
                },
                {
                    "title": "Twitter: post, video and hashtag feed types"
                },
                {
                    "title": "Twitter block: timeline header, footer and language"
                },
                {
                    "title": "Twitter: X icon for the buttons"
                }
            ]
        }
    ]
};

export const pricingInfo = {
    pluginId: 16150,
    planId: 27386,
    licenses: [
        1,
        3,
        null
    ],
    button: {
        label: 'Buy Now ➜'
    },
    featured: {
        selected: 3, // choose from licenses item
    }
}

export const welcomeInfo = (adminUrl) => ({
    keywords: ['TikTok', 'Instagram', 'Pinterest', 'Twitter'],
    keywordsLabel: 'Feeds',
    gettingStarted: {
        tabs: [
            {
                key: 'gutenberg',
                label: 'Gutenberg',
                icon: gutenbergTabIcon,
                steps: [
                    {
                        num: 1,
                        title: 'Open the Block Editor',
                        body: 'Create a new post or page — or edit an existing one. Click the <strong>+</strong> inserter in the top-left, or just type <strong>/</strong> followed by a network name such as <strong>/tiktok</strong> or <strong>/instagram</strong> to drop in a feed block.',
                        link: { url: `${adminUrl}post-new.php`, label: 'Open Editor' }
                    },
                    {
                        num: 2,
                        title: 'Pick a Network & Connect',
                        body: 'Choose your platform below — <strong>TikTok</strong>, <strong>Instagram</strong>, <strong>Pinterest</strong>, or <strong>Twitter</strong> — then connect your account or paste your source right inside the block.'
                    },
                    {
                        num: 3,
                        title: 'Customize & Publish',
                        body: 'Fine-tune the layout, columns, and colors from the block settings sidebar, then hit <strong>Publish</strong> — your feed goes live instantly. 🎉'
                    }
                ]
            },
            {
                key: 'shortcode',
                label: 'ShortCode',
                icon: shortcodeTabIcon,
                steps: [
                    {
                        num: 1,
                        title: 'Create a New Feed',
                        body: 'Go to <strong>My Social Feeds &rsaquo; Add New</strong> to create a reusable feed you can embed anywhere with a single shortcode.',
                        link: { url: `${adminUrl}post-new.php?post_type=msfbp`, label: 'Add New Feed' }
                    },
                    {
                        num: 2,
                        title: 'Build Your Feed',
                        body: 'Pick your network (<strong>TikTok</strong>, <strong>Instagram</strong>, <strong>Pinterest</strong>, or <strong>Twitter</strong>), connect your account, and style the feed to match your site.'
                    },
                    {
                        num: 3,
                        title: 'Publish & Copy the Shortcode',
                        body: 'Click <strong>Publish</strong>, then open the <strong>My Social Feeds</strong> list. Click the value in the <strong>ShortCode</strong> column — e.g. <code>[msfbp-social-feeds id=2460]</code> — to copy it to your clipboard.',
                        link: { url: `${adminUrl}edit.php?post_type=msfbp`, label: 'All Feeds' }
                    },
                    {
                        num: 4,
                        title: 'Paste Anywhere',
                        body: 'Drop the shortcode into any post, page, widget area, or a <strong>Shortcode</strong> block — your feed renders instantly on the front end.'
                    }
                ]
            },
            {
                key: 'elementor',
                label: 'Elementor',
                icon: elementorTabIcon,
                steps: [
                    {
                        num: 1,
                        title: 'Create a Feed Shortcode',
                        body: 'Go to <strong>My Social Feeds &rsaquo; Add New</strong>, build and customize your feed, then <strong>Publish</strong>. Copy its shortcode from the <strong>My Social Feeds</strong> list.',
                        link: { url: `${adminUrl}post-new.php?post_type=msfbp`, label: 'Add New Feed' }
                    },
                    {
                        num: 2,
                        title: 'Add the Shortcode Widget',
                        body: 'Edit any page with Elementor, search for the <strong>Shortcode</strong> widget, and drag it onto the canvas where you want the feed to appear.'
                    },
                    {
                        num: 3,
                        title: 'Paste & Preview',
                        body: 'Paste your shortcode — e.g. <code>[msfbp-social-feeds id=2460]</code> — into the widget’s <strong>Shortcode</strong> field. Elementor renders a live preview right away.'
                    }
                ]
            },
            {
                key: 'php',
                label: 'Theme / PHP',
                icon: phpTabIcon,
                steps: [
                    {
                        num: 1,
                        title: 'Create a Feed Shortcode',
                        body: 'Go to <strong>My Social Feeds &rsaquo; Add New</strong>, build and customize your feed, then <strong>Publish</strong>. Copy its shortcode from the <strong>My Social Feeds</strong> list.',
                        link: { url: `${adminUrl}post-new.php?post_type=msfbp`, label: 'Add New Feed' }
                    },
                    {
                        num: 2,
                        title: 'Open Your Theme Template',
                        body: 'Open the template file where the feed should appear — for example <code>single.php</code>, <code>page.php</code>, or a custom template part.'
                    },
                    {
                        num: 3,
                        title: 'Render with do_shortcode()',
                        body: 'Add <code>&lt;?php echo do_shortcode( \'[msfbp-social-feeds id=2460]\' ); ?&gt;</code> to your template (swap in your feed’s ID) to output the feed on the front end.'
                    }
                ]
            }
        ]
    },

    changelogsLimit: 6,
    changelogsReadMoreLabel: 'View More Changelogs',
    changelogs: [
        {
            version: '1.0.10 - 22 December, 2026',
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
            version: '1.0.9 - 21 December, 2026',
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