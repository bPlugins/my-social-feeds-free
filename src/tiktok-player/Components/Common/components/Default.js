

import { __ } from '@wordpress/i18n';
import { tiktokVerifyIcon } from '../../../utils/icons';
import { safeUrl } from '../../../../utils/safe';
const Default = ({ isProfileImg, userInfo, isDisplayName, isShareBtn, shareBtn, isFollowing, isFollowers, isTotalLike, isBio }) => {
    return <div className="msfbp-user-profile-info msfbp-profile-card">
        <div className="msfbp-profile-info">
            {isProfileImg &&
                <div className="msfbp-profile-img">
                    <img src={userInfo.avatar_url} alt="" />
                </div>
            }

            <div className="msfbp-display-name-share">
                {isDisplayName &&
                    <a href={safeUrl(userInfo.profile_deep_link)}>{userInfo.display_name}
                        {userInfo.is_verified && <>
                            {tiktokVerifyIcon}
                        </>
                        }
                    </a>
                }
                {isShareBtn &&
                    <a className="msfbp-tiktok-share-btn" href={safeUrl(userInfo.profile_deep_link)}>{shareBtn}</a>
                }
            </div>
        </div>
        <div className="msfbp-social-count">
            <ul>
                {isFollowing &&
                    <li><span>{userInfo.following_count}</span>{__('Following', 'my-social-feeds')}</li>
                }
                {isFollowers &&
                    <li><span>{userInfo.follower_count}</span>{__('Followers', 'my-social-feeds')}</li>
                }
                {isTotalLike &&
                    <li><span>{userInfo.likes_count}</span>{__('Likes', 'my-social-feeds')}</li>
                }

            </ul>
        </div>
        {isBio &&
            <div className="msfbp-user-bio">
                <p>
                    {userInfo.bio_description}
                </p>
            </div>
        }
    </div>
}
export default Default;