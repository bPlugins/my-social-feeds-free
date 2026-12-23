
import { ratioCheck } from '../../utils/functions';
import { getColorsCSS, getTypoCSS } from '../../../../../bpl-tools/utils/getCSS';
import { box, css, cssId, prop } from '../../../utils/css';

const Style = ({ attributes, elId }) => {
	const { profilebgColor, profileAlignment, profilePadding, columnGap, rowGap, displayNameColor, nameTypo, btnPadding, shareBtnTypo, layoutColors, sharebtnColors, sharebtnHoverColors, countNumColor, TextColor, InfoTypo, bioColor, bioTypo, overlyColor, overlyIconColor, btnTypo, loadMoreBtnColors, videoCoverImage, viewLoadBtnPadding, loadMoreBtnHoverColors } = attributes;

	const ratio = css(ratioCheck(String(videoCoverImage?.ratio || '9:16')));

	const mainEl = `#${cssId(elId)}`;
	const modalMainEl = `.dialog-content-${cssId(elId)}`;

	return <style dangerouslySetInnerHTML={{
		__html: `

		${getTypoCSS(`${mainEl} .ttptiktok .ttpProfile .userProfileInfo .displayNameShare a:nth-child(1)`, nameTypo)?.styles}

		${getTypoCSS(`${mainEl} .ttptiktok .ttpProfile .userProfileInfo .profileInfo .displayNameShare .ttpShareBtn`, shareBtnTypo)?.styles}

		${getTypoCSS(`${mainEl} .ttptiktok .ttpProfile .userProfileInfo .user_bio p`, bioTypo)?.styles}
		${getTypoCSS(`${mainEl} .ttptiktok .ttpProfile .ProfileCard ul li`, InfoTypo)?.styles}
		${getTypoCSS(`${mainEl} .ttptiktok .ttpHasMore button, ${mainEl} .ttptiktok .ttpHasMore a`, btnTypo)?.styles}


		${mainEl} .ttptiktok .msfbp-tiktok-items{
			${prop('grid-gap', `${css(rowGap, '0')} ${css(columnGap, '0')}`)}
			${getColorsCSS(layoutColors)};
		}


		${mainEl} .feedInfoArea span {
			${prop('color', css(overlyIconColor))}
		}


		${mainEl} .ttptiktok .ttpProfile {
			${prop('background-color', css(profilebgColor))}
			${prop('padding', box(profilePadding))}
		}

		${mainEl} .ttptiktok .ttpProfile .userProfileInfo {
			${prop('align-items', css(profileAlignment))}
		}

		${mainEl} .ttptiktok .ttpProfile .userProfileInfo .displayNameShare a:nth-child(1){
			color:${css(displayNameColor, '#fff')};
		}

		${mainEl} .ttptiktok .ttpProfile .userProfileInfo .profileInfo .displayNameShare .ttpShareBtn{
			${getColorsCSS(sharebtnColors)};
			${prop('padding', box(btnPadding))}
		}

		${mainEl} .ttptiktok .ttpProfile .userProfileInfo .profileInfo .displayNameShare .ttpShareBtn:hover{
			${getColorsCSS(sharebtnHoverColors)};
		}
		
		${mainEl} .ttptiktok .ttpProfile .userProfileInfo .social_count ul li span{
			${prop('color', css(countNumColor))}
		}

		${mainEl} .ttptiktok .ttpProfile .userProfileInfo .social_count ul li{
			${prop('color', css(TextColor))}
		}

		${mainEl} .ttptiktok .ttpProfile .userProfileInfo .user_bio p{
			${prop('color', css(bioColor))}
		}


		${mainEl} .ttptiktok .msfbp-tiktok-items .feedMainArea .feedInfoArea {
			${prop('background', css(overlyColor))}
		}

		${mainEl} .ttptiktok .feedMainArea .msfbp-feed-item .square {
			${prop('padding-top', ratio && `${ratio}%`)}
		}

		${mainEl} .ttptiktok .ttpHasMore button,${mainEl} .ttptiktok .ttpHasMore a {
			${getColorsCSS(loadMoreBtnColors)};
			${prop('padding', box(viewLoadBtnPadding))}
		}

		${mainEl} .ttptiktok .ttpHasMore button:hover,
		${mainEl} .ttptiktok .ttpHasMore a:hover {
			${getColorsCSS(loadMoreBtnHoverColors)};
		}

		${modalMainEl} {
			${getColorsCSS(layoutColors)};
		}


		`.replace(/\s+/g, ' ')
	}} />;
}
export default Style;