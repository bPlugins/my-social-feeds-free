import { __ } from '@wordpress/i18n';
import { pricingUrl } from './data';

// One plain line at the bottom of a block's settings sidebar that links to the Pro plans.
const MoreInPro = () => <p className='msfbp-more-in-pro'>
	<a href={pricingUrl()} target='_blank' rel='noopener noreferrer'>{__('More options in My Social Feeds Pro', 'my-social-feeds')}</a>
</p>;
export default MoreInPro;
