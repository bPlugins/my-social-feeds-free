import { __ } from '@wordpress/i18n';


export const types = [
	{ label: __('Timeline', 'my-social-feeds'), value: 'timeline' },
	{ label: __('Follow Button', 'my-social-feeds'), value: 'follow' },
	{ label: __('Tweet Button', 'my-social-feeds'), value: 'tweet' },
];

// Feed types that only My Social Feeds Pro renders: lets the editor explain a block saved with one of them.
export const proFeeds = [
	{ label: __('Post Feed', 'my-social-feeds'), desc: __('Embed any specific tweet/post', 'my-social-feeds'), value: 'post' },
	{ label: __('Video Feed', 'my-social-feeds'), desc: __('Show video from any tweet', 'my-social-feeds'), value: 'video' },
	{ label: __('Hashtag Feed', 'my-social-feeds'), desc: __('Quick tweet with a hashtag', 'my-social-feeds'), value: 'tag' },
];
export const themes = [
	{ label: __('Dark', 'my-social-feeds'), value: 'dark' },
	{ label: __('Light', 'my-social-feeds'), value: 'light' }
];
export const yesNoOptions = [
	{ label: __('Yes', 'my-social-feeds'), value: 'yes' },
	{ label: __('No', 'my-social-feeds'), value: 'no' }
];
export const generalStyleTabs = [
	{ name: 'general', title: __('General', 'my-social-feeds') },
	{ name: 'style', title: __('Style', 'my-social-feeds') }
];