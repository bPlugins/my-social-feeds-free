import { __ } from '@wordpress/i18n';
import { safeUrl } from '../../../../utils/safe';

const Profile = ({attributes, pins}) => {
    
    const {elements} = attributes;
    const {isImage, isName, isDesc, isFollower, isPin, isBtn} = elements;
    const { image_small_url, full_name, profile_url: remoteUrl, follower_count, pin_count, about } = pins?.user || {};
    const profile_url = safeUrl(remoteUrl);
    
    return <div className='msfbp-pinterest-profile'>
        {isImage && <div className="msfbp-profile-image">
            <a href={profile_url}>
                <img src={image_small_url} alt={full_name || ''} />
            </a>
        </div>}
        {isName && <div className="msfbp-name">
            <a href={profile_url}>
                <span>@</span>
                <span>{full_name}</span>
            </a>
        </div>}
        {isDesc && <div className="msfbp-about">
            <p>{about}</p>
        </div>}
        <div className="msfbp-count-area">
            {isFollower && <div className="msfbp-follower">
                <span>{__('Follower:', 'my-social-feeds')} {follower_count}</span>
            </div>}
            {isPin && <div className="msfbp-pin">
                <span>{__('Pin:', 'my-social-feeds')} {pin_count}</span>
            </div>}
        </div>
        {isBtn && <div className="msfbp-follow-btn">
            <a target="_blank" rel="noreferrer" href={profile_url}>{__('Follow Us On Pinterest', 'my-social-feeds')}</a>
        </div>}
    </div>
}
export default Profile;