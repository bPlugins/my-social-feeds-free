

import { playCount } from '../../../../utils/icons';
import { css } from '../../../../../utils/css';
const PlayIcon = ({ isView, overlyIcon, overlyIconColor, view_count }) => {
    return isView && <p>{playCount(css(overlyIconColor, '#fff'), overlyIcon?.size)} <span>{view_count}</span></p>
}
export default PlayIcon;