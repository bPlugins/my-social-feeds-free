
const Profile = ({attributes, pins}) => {
    
    const {elements} = attributes;
    const {isImage, isName, isDesc, isFollower, isPin, isBtn} = elements;
    const {image_small_url, full_name, profile_url, follower_count, pin_count, about } = pins?.user || {};
    
    return <div className='msfbp-pinterest-profile'>
        {isImage && <div className="msfbp-profile-image">
            <a href={profile_url}>
                <img src={image_small_url} alt="full_name" />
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
                <span>Follower: {follower_count}</span>
            </div>}
            {isPin && <div className="msfbp-pin">
                <span>Pin: {pin_count}</span>
            </div>}
        </div>
        {isBtn && <div className="msfbp-follow-btn">
            <a target="__blank" href={profile_url}>Follow Us On Pinterest</a>
        </div>}
    </div>
}
export default Profile;