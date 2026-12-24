import { twitterIcon } from "../../utils/icons";

const TweetButton = ({ attributes }) => {
    const { userName, button } = attributes

    const handleTwitterTweet = () => {
        const twitterUrl = `https://twitter.com/intent/tweet?screen_name=${userName}&text=${button.tweetText}`;
        window.open(twitterUrl, '_blank');
    };

    return <a onClick={handleTwitterTweet} className="msfbp-twitter-button">
        {twitterIcon()}
        <span>Tweet to @{userName}</span>
    </a>
}

export default TweetButton;