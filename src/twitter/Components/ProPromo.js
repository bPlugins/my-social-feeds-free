import { __ } from '@wordpress/i18n';

import { adminUrl } from '../utils/functions';
import { proFeeds } from '../utils/options';

const crownIcon = (
	<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'>
		<path d='M12 2.5 14.9 8l6.1.9-4.4 4.3 1 6.1-5.6-2.9L6.4 19.3l1-6.1L3 8.9 9.1 8 12 2.5Z' opacity='0' />
		<path d='M3 6.5 6.8 11 12 4l5.2 7L21 6.5 19.3 18H4.7L3 6.5Zm2.4 3.2L6.4 16h11.2l1-6.3-3 3.9L12 7.2 8.4 13.6l-3-3.9Z' />
	</svg>
);

const feedIcons = {
	post: (
		<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'>
			<path d='M4 3h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Zm2 4v2h12V7H6Zm0 4v2h12v-2H6Zm0 4v2h8v-2H6Z' />
		</svg>
	),
	video: (
		<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'>
			<path d='M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm-2 6.2 6 3.8-6 3.8V8.2Z' />
		</svg>
	),
	tag: (
		<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'>
			<path d='m9.6 3-1 5H13l1-5h2l-1 5h4v2h-4.4l-1 4H17v2h-4.8l-1 5h-2l1-5H5.8l-1 5h-2l1-5H0v-2h4.2l1-4H1v-2h4.6l1-5h2ZM8.2 10l-1 4h4.4l1-4H8.2Z' />
		</svg>
	)
};

/**
 * Big, modern upgrade card — shown in the block canvas (empty state).
 */
export const ProPromoCard = () => (
	<div className='msfProCard'>
		<span className='msfProCard__badge'>{crownIcon}{__('PREMIUM', 'my-social-feeds')}</span>

		<h3 className='msfProCard__title'>{__('Unlock 3 More Feed Types', 'my-social-feeds')}</h3>
		<p className='msfProCard__sub'>{__('Take your Twitter / X feeds further with Pro.', 'my-social-feeds')}</p>

		<div className='msfProCard__grid'>
			{proFeeds.map(feed => (
				<div className='msfProCard__item' key={feed.value}>
					<span className='msfProCard__icon'>{feedIcons[feed.value]}</span>
					<span className='msfProCard__name'>{feed.label}</span>
					<span className='msfProCard__desc'>{feed.desc}</span>
				</div>
			))}
		</div>

		<a className='msfProCard__cta' href={adminUrl()} target='_blank' rel='noopener noreferrer'>
			{crownIcon}{__('Upgrade to Pro', 'my-social-feeds')}
		</a>
	</div>
);

/**
 * Small, compact reminder card — shown in the Inspector sidebar.
 */
export const ProMiniCard = () => (
	<a className='msfProMini' href={adminUrl()} target='_blank' rel='noopener noreferrer'>
		<span className='msfProMini__icon'>{crownIcon}</span>
		<span className='msfProMini__body'>
			<strong>{__('3 more feed types in Pro', 'my-social-feeds')}</strong>
			<span>{proFeeds.map(feed => feed.label.replace(' Feed', '')).join(' · ')}</span>
		</span>
		<span className='msfProMini__arrow' aria-hidden='true'>&rarr;</span>
	</a>
);
