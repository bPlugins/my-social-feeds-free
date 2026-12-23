
import { comment, heart } from '../../../../utils/icons';
import { css } from '../../../../../utils/css';
const TwoIcon = ({ isComment, isLike, overlyIconColor, overlyIcon, comment_count, like_count }) => {
    // The saved colour goes into an SVG fill, so it is checked like any CSS value
    const color = css(overlyIconColor, '#fff');
    return <>
        {isComment &&
            <p>{comment(color, overlyIcon?.size)}<span>{comment_count}</span></p>
        }
        {isLike &&
            <p> {heart(color, overlyIcon?.size)}<span>{like_count}</span> </p>
        }
    </>
}
export default TwoIcon;