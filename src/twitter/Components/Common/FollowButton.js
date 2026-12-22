import { twitterIcon } from "../../utils/icons";

const FollowButton = ({ attributes }) => {
    const { userName } = attributes;

    const handleTwitterFollow = () => {
        const twitterUrl = `https://twitter.com/intent/follow?region=follow_link&screen_name=${userName}`;
        window.open(twitterUrl, '_blank');
    };

    return <a onClick={handleTwitterFollow} rel='noreferrer' className="etfButton">
        {twitterIcon()}
        <span> Follow @{userName}</span>
    </a>
}
export default FollowButton;