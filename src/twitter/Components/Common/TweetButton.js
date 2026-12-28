import { __, sprintf } from '@wordpress/i18n';
import { twitterIcon } from "../../utils/icons";

const TweetButton = ({ attributes }) => {
    const { userName, button } = attributes

    const handleTwitterTweet = () => {
        const twitterUrl = `https://twitter.com/intent/tweet?screen_name=${encodeURIComponent(userName || '')}&text=${encodeURIComponent(button?.tweetText || '')}`;
        window.open(twitterUrl, '_blank');
    };

    return <a onClick={handleTwitterTweet} className="msfbp-twitter-button">
        {twitterIcon()}
        <span>{sprintf(
            /* translators: %s: X (Twitter) user name. */
            __('Tweet to @%s', 'my-social-feeds'), userName || '')}</span>
    </a>
}

export default TweetButton;