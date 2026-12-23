import { getBackgroundCSS, getBorderCSS, getColorsCSS, getSpaceCSS, getTypoCSS } from '../../../../../bpl-tools/utils/getCSS';
import { css, cssId, prop } from '../../../utils/css';

const Style = ({ attributes, clientId }) => {
	const { columnGap, rowGap, profileInfo, background, padding, border, followBtnColors, followBtnHovColors, loadMoreBtnColors, loadMoreBtnHovColors, loadMoreBtnTypo, captionBG, captionTypo, captionColor } = attributes;
	const { photoSize = '55px', userNameColor = '#4527a4' } = profileInfo || {};

	const feedSl = `#ifbInstagramFeed-${cssId(clientId)} .ifbInstagramFeed`;
	const galleryItemSl = `${feedSl} .msfbp-gallery-item`;
	const profileSl = `${feedSl} .msfbp-instagram-profile`;

	return <style dangerouslySetInnerHTML={{
		__html: `
		${getTypoCSS(`${galleryItemSl} .msfbp-caption p`, captionTypo)?.styles}

		${getTypoCSS(`${feedSl} .msfbp-load-more`, loadMoreBtnTypo)?.styles}

		${feedSl}{
			${getBackgroundCSS(background)}
			padding: ${getSpaceCSS(padding)};
			${getBorderCSS(border)}
		}
		${feedSl} .galleryHeader{
			${prop('margin-bottom', css(rowGap))}
		}

		${profileSl} .profileImg  {
			width: ${css(photoSize, '55px')};
			min-width: ${css(photoSize, '55px')};
			height: ${css(photoSize, '55px')};
		}
		${profileSl} .userName {
			${prop('color', css(userNameColor))}
		}

		${feedSl} .followBtn{
			${getColorsCSS(followBtnColors || { color: '#fff', bg: '#4527a4' })}
		}
		${feedSl} .followBtn:hover{
			${getColorsCSS(followBtnHovColors || { color: '#fff', bg: '#8344c5' })}
		}

		${feedSl} .msfbp-load-more{
			${getColorsCSS(loadMoreBtnColors || { color: '#fff', bg: '#4527a4' })}
		}
		${feedSl} .msfbp-load-more:hover{
			${getColorsCSS(loadMoreBtnHovColors || { color: '#fff', bg: '#8344c5' })}
		}

		${feedSl} .msfbp-instagram-gallery{
			${prop('grid-gap', `${css(rowGap, '0')} ${css(columnGap, '0')}`)}
		}
		${galleryItemSl} figure .msfbp-caption{
			${getBackgroundCSS(captionBG)}
		}
		${galleryItemSl} .msfbp-caption p{
			${prop('color', css(captionColor))}
		}
		`.replace(/\s+/g, ' ')
	}} />
}
export default Style;