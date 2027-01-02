import { __, sprintf } from '@wordpress/i18n';
import { twitterIcon } from "../../utils/icons";

const FollowButton = ({ attributes }) => {
    const { userName } = attributes;

    const twitterUrl = `https://twitter.com/intent/follow?region=follow_link&screen_name=${encodeURIComponent(userName || '')}`;

    return <a href={twitterUrl} target='_blank' rel='noreferrer' className="msfbp-twitter-button">
        {twitterIcon()}
        <span> {sprintf(
            /* translators: %s: X (Twitter) user name. */
            __('Follow @%s', 'my-social-feeds'), userName || '')}</span>
    </a>
}
export default FollowButton;