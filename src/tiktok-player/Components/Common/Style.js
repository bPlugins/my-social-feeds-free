
import { ratioCheck } from '../../utils/functions';
import { getColorsCSS, getTypoCSS } from '../../../../../bpl-tools/utils/getCSS';
import { box, css, cssId, cssObj, prop } from '../../../utils/css';

const Style = ({ attributes, elId }) => {
	const { profilebgColor, profileAlignment, profilePadding, columnGap, rowGap, displayNameColor, nameTypo, btnPadding, shareBtnTypo, layoutColors, sharebtnColors, sharebtnHoverColors, countNumColor, TextColor, InfoTypo, bioColor, bioTypo, overlyColor, overlyIconColor, btnTypo, loadMoreBtnColors, videoCoverImage, viewLoadBtnPadding, loadMoreBtnHoverColors } = attributes;

	const ratio = css(ratioCheck(String(videoCoverImage?.ratio || '9:16')));

	const mainEl = `#${cssId(elId)}`;
	const modalMainEl = `.dialog-content-${cssId(elId)}`;

	return <style dangerouslySetInnerHTML={{
		__html: `

		${getTypoCSS(`${mainEl} .msfbp-tiktok .msfbp-profile .msfbp-user-profile-info .msfbp-display-name-share a:nth-child(1)`, cssObj(nameTypo))?.styles}

		${getTypoCSS(`${mainEl} .msfbp-tiktok .msfbp-profile .msfbp-user-profile-info .msfbp-profile-info .msfbp-display-name-share .msfbp-tiktok-share-btn`, cssObj(shareBtnTypo))?.styles}

		${getTypoCSS(`${mainEl} .msfbp-tiktok .msfbp-profile .msfbp-user-profile-info .msfbp-user-bio p`, cssObj(bioTypo))?.styles}
		${getTypoCSS(`${mainEl} .msfbp-tiktok .msfbp-profile .msfbp-profile-card ul li`, cssObj(InfoTypo))?.styles}
		${getTypoCSS(`${mainEl} .msfbp-tiktok .msfbp-has-more button, ${mainEl} .msfbp-tiktok .msfbp-has-more a`, cssObj(btnTypo))?.styles}


		${mainEl} .msfbp-tiktok .msfbp-tiktok-items{
			${prop('grid-gap', `${css(rowGap, '0')} ${css(columnGap, '0')}`)}
			${getColorsCSS(cssObj(layoutColors))};
		}


		${mainEl} .msfbp-feed-info-area span {
			${prop('color', css(overlyIconColor))}
		}


		${mainEl} .msfbp-tiktok .msfbp-profile {
			${prop('background-color', css(profilebgColor))}
			${prop('padding', box(profilePadding))}
		}

		${mainEl} .msfbp-tiktok .msfbp-profile .msfbp-user-profile-info {
			${prop('align-items', css(profileAlignment))}
		}

		${mainEl} .msfbp-tiktok .msfbp-profile .msfbp-user-profile-info .msfbp-display-name-share a:nth-child(1){
			color:${css(displayNameColor, '#fff')};
		}

		${mainEl} .msfbp-tiktok .msfbp-profile .msfbp-user-profile-info .msfbp-profile-info .msfbp-display-name-share .msfbp-tiktok-share-btn{
			${getColorsCSS(cssObj(sharebtnColors))};
			${prop('padding', box(btnPadding))}
		}

		${mainEl} .msfbp-tiktok .msfbp-profile .msfbp-user-profile-info .msfbp-profile-info .msfbp-display-name-share .msfbp-tiktok-share-btn:hover{
			${getColorsCSS(cssObj(sharebtnHoverColors))};
		}
		
		${mainEl} .msfbp-tiktok .msfbp-profile .msfbp-user-profile-info .msfbp-social-count ul li span{
			${prop('color', css(countNumColor))}
		}

		${mainEl} .msfbp-tiktok .msfbp-profile .msfbp-user-profile-info .msfbp-social-count ul li{
			${prop('color', css(TextColor))}
		}

		${mainEl} .msfbp-tiktok .msfbp-profile .msfbp-user-profile-info .msfbp-user-bio p{
			${prop('color', css(bioColor))}
		}


		${mainEl} .msfbp-tiktok .msfbp-tiktok-items .msfbp-feed-main-area .msfbp-feed-info-area {
			${prop('background', css(overlyColor))}
		}

		${mainEl} .msfbp-tiktok .msfbp-feed-main-area .msfbp-feed-item .msfbp-square {
			${prop('padding-top', ratio && `${ratio}%`)}
		}

		${mainEl} .msfbp-tiktok .msfbp-has-more button,${mainEl} .msfbp-tiktok .msfbp-has-more a {
			${getColorsCSS(cssObj(loadMoreBtnColors))};
			${prop('padding', box(viewLoadBtnPadding))}
		}

		${mainEl} .msfbp-tiktok .msfbp-has-more button:hover,
		${mainEl} .msfbp-tiktok .msfbp-has-more a:hover {
			${getColorsCSS(cssObj(loadMoreBtnHoverColors))};
		}

		${modalMainEl} {
			${getColorsCSS(cssObj(layoutColors))};
		}


		`.replace(/\s+/g, ' ')
	}} />;
}
export default Style;