import { __ } from '@wordpress/i18n';
import Image from '../child/Image';
import PlayIcon from '../child/PlayIcon';
import Popup from '../child/Popup';
import TwoIcon from '../child/TwoIcon';
import { onTriggerKeyDown } from '../../../../../utils/lightbox';
const Default = ({ videos, attributes, elId }) => {
    const { isLike, isComment, isView, overlyIconColor, overlyIcon } = attributes;

    return videos?.map((feed, index) => {
        const { cover_image_url, id, title, comment_count, like_count, view_count } = feed || {};
        return cover_image_url && <div key={index} className='feedMainArea'>

            <Popup index={index} elId={elId} id={id} />

            <div data-msfbp-lightbox={`ttp-dialog-${elId}`} data-src={`#ttp-dialog-content-${elId}${index}`} className="feedItem msfbp-feed-item" role="button" tabIndex={0} aria-label={title || __('Open video', 'my-social-feeds')} onKeyDown={onTriggerKeyDown}>
                <div className="feedItemImg square" >
                    <Image cover_image_url={cover_image_url} />
                </div>
                <div className="feedInfoArea">
                    <div className="feedItemInfo">
                        <TwoIcon isComment={isComment} isLike={isLike} overlyIconColor={overlyIconColor} overlyIcon={overlyIcon} comment_count={comment_count} like_count={like_count} />
                    </div>

                    <div className="feedPlayCount">
                        <PlayIcon isView={isView} overlyIcon={overlyIcon} overlyIconColor={overlyIconColor} view_count={view_count} />
                    </div>
                </div>
            </div>
        </div>
    })
}
export default Default;
