
import { createRoot } from 'react-dom/client';
import './style.scss';
import Style from './Style';
import Timeline from './Components/Common/Timeline';
import FollowButton from './Components/Common/FollowButton';
import TweetButton from './Components/Common/TweetButton';
import { ownId, parseAttributes } from '../utils/safe';
import { onReady } from '../utils/ready';

// Block Name
onReady(() => {
	const blockEls = document.querySelectorAll('.wp-block-etf-twitter-feed');
	blockEls.forEach(blockEl => {
		const attributes = parseAttributes(blockEl);
		if (!attributes) {
			return;
		}

		createRoot(blockEl).render(<>
			<Style attributes={attributes} id={ownId(blockEl, 'msfbp-twitter-feed')} />
			<TwitterFeed attributes={attributes} />
		</>);

		blockEl?.removeAttribute('data-attributes');
	});
});

const TwitterFeed = ({ attributes }) => {
	const { type } = attributes;

	return <div className={`msfbp-twitter-feed`}>
		{type == "timeline" && <Timeline attributes={attributes} />}
		{type == "follow" && <FollowButton attributes={attributes} />}
		{type == "tweet" && <TweetButton attributes={attributes} />}
	</div>
}