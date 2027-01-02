import { __, sprintf } from '@wordpress/i18n';
import { twitterIcon } from "../../utils/icons";

const TweetButton = ({ attributes }) => {
    const { userName, button } = attributes

    const twitterUrl = `https://twitter.com/intent/tweet?screen_name=${encodeURIComponent(userName || '')}&text=${encodeURIComponent(button?.tweetText || '')}`;

    return <a href={twitterUrl} target='_blank' rel='noreferrer' className="msfbp-twitter-button">
        {twitterIcon()}
        <span>{sprintf(
            /* translators: %s: X (Twitter) user name. */
            __('Tweet to @%s', 'my-social-feeds'), userName || '')}</span>
    </a>
}

export default TweetButton;