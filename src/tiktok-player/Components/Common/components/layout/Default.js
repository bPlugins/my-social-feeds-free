import { __ } from '@wordpress/i18n';
import Image from '../child/Image';
import PlayIcon from '../child/PlayIcon';
import Popup from '../child/Popup';
import TwoIcon from '../child/TwoIcon';
import { onTriggerKeyDown } from '../../../../../utils/lightbox';
const Default = ({ videos, attributes, elId }) => {
    const { isLike, isComment, isView, overlyIconColor, overlyIcon } = attributes;

    return videos?.map((feed, index) => {
        const { cover_image_url, id, video_description, comment_count, like_count, view_count } = feed || {};
        return cover_image_url && <div key={index} className='msfbp-feed-main-area'>

            <Popup index={index} elId={elId} id={id} />

            <div data-msfbp-lightbox={`msfbp-tiktok-dialog-${elId}`} data-src={`#msfbp-tiktok-dialog-content-${elId}${index}`} className="msfbp-feed-item" role="button" tabIndex={0} aria-label={video_description || __('Open video', 'my-social-feeds')} onKeyDown={onTriggerKeyDown}>
                <div className="msfbp-feed-item-img msfbp-square" >
                    <Image cover_image_url={cover_image_url} />
                </div>
                <div className="msfbp-feed-info-area">
                    <div className="msfbp-feed-item-info">
                        <TwoIcon isComment={isComment} isLike={isLike} overlyIconColor={overlyIconColor} overlyIcon={overlyIcon} comment_count={comment_count} like_count={like_count} />
                    </div>

                    <div className="msfbp-feed-play-count">
                        <PlayIcon isView={isView} overlyIcon={overlyIcon} overlyIconColor={overlyIconColor} view_count={view_count} />
                    </div>
                </div>
            </div>
        </div>
    })
}
export default Default;
