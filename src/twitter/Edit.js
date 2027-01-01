import { useEffect } from 'react';
import { __ } from '@wordpress/i18n';
import { produce } from 'immer';
import { useBlockProps } from '@wordpress/block-editor';
// Settings Components
import { tabController } from '../../../bpl-tools/utils/functions';
import { withSelect } from "@wordpress/data";
import Settings from './Settings';
import Style from './Style';
import { Placeholder } from '@wordpress/components';
import Timeline from './Components/Common/Timeline';
import FollowButton from './Components/Common/FollowButton';
import TweetButton from './Components/Common/TweetButton';
import { twitterIcon } from './utils/icons';
import { types, proFeeds } from './utils/options';
import { pricingUrl } from '../utils/data';
import { BtnGroup } from '../../../bpl-tools/Components';
import ClipBoard from '../ClipBoard';

const Edit = props => {

	const { attributes, setAttributes, clientId, isSelected, currentPostId, CPTType } = props;
	const { type } = attributes;
	const proFeed = proFeeds.find(feed => feed.value === type); // Saved with Pro: the free plugin shows nothing for it on the site

	useEffect(() => { clientId && setAttributes({ cId: clientId.substring(0, 10) }); }, [clientId]); // Set & Update clientId to cId

	useEffect(() => tabController(), [isSelected]);
	const shortcode = `[msfbp-social-feeds id=${currentPostId}]`;

	const updateObj = (object, property, val, childProp = false) => {
		const newObj = produce(attributes[object], draft => {
			if (false !== childProp) {
				draft[property][childProp] = val;
			} else {
				draft[property] = val;
			}
		});
		setAttributes({ [object]: newObj });
	}
	const id = `msfbp-twitter-${clientId}`

	return <>
		<Settings clientId={clientId} attributes={attributes} setAttributes={setAttributes} updateObj={updateObj} />

		<div {...useBlockProps()} id={id}>
			<Style attributes={attributes} id={id} />

			<div className={`msfbp-twitter-feed`}>
				{CPTType === "msfbp" && <ClipBoard shortcode={shortcode} />}
				{proFeed ? <Placeholder icon={twitterIcon('#03A9F4')} label={proFeed.label} instructions={__('This feed type comes with My Social Feeds Pro. The free plugin shows nothing for it on your site. Choose a free feed type instead:', 'my-social-feeds')}>
					<BtnGroup value={type} onChange={val => setAttributes({ type: val })} options={types} />
					<a href={pricingUrl()} target='_blank' rel='noopener noreferrer'>{__('Get Pro', 'my-social-feeds')}</a>
				</Placeholder> : type ? <>
					{type == "timeline" && <div className="msfbp-twitter-iframe">
						<Timeline attributes={attributes} />
					</div>}
					{type == "follow" && <FollowButton attributes={attributes} />}
					{type == "tweet" && <TweetButton attributes={attributes} />}
				</> :
					<Placeholder icon={twitterIcon('#03A9F4')} instructions={__("Choose a Feed type to get started.", "my-social-feeds")} label={__("Choose a Feed Type", "my-social-feeds")}>
						<BtnGroup value={type} onChange={val => setAttributes({ type: val })} options={types} />
					</Placeholder>}
			</div>
		</div>
	</>;
};
export default withSelect((select) => {
	const currentPostId = select('core/editor')?.getCurrentPostId?.(); // no such store on the Widgets screen
	const CPTType = select('core/editor')?.getCurrentPostType?.();
	return {
		currentPostId,
		CPTType
	};
})(Edit);


