import { getBackgroundCSS, getBorderCSS, getColorsCSS, getTypoCSS } from '../../../../../bpl-tools/utils/getCSS';
import { ratioCheck } from '../../utils/functions';
import { box, css, cssId, cssObj, prop, safeBackground } from '../../../utils/css';

const Style = ({ attributes, eleId }) => {
	const { profileWrapper, name, about, countArea, button, columnGap, rowGap, pinCoverImage, image } = attributes;
	const { background } = profileWrapper || {};

	const ratio = css(ratioCheck(String(pinCoverImage?.ratio || '9:16')));

	const mainSl = `#${cssId(eleId)}`;
	return <style dangerouslySetInnerHTML={{
		__html: `

			${getTypoCSS(`${mainSl} .msfbp-pinterest-profile .msfbp-follow-btn a`, cssObj(button?.typo))?.styles}
			${getTypoCSS(`${mainSl} .msfbp-pinterest-profile .msfbp-count-area span`, cssObj(countArea?.typo))?.styles}
			${getTypoCSS(`${mainSl} .msfbp-pinterest-profile .msfbp-about p`, cssObj(about?.typo))?.styles}
			${getTypoCSS(`${mainSl} .msfbp-pinterest-profile .msfbp-name a span`, cssObj(name?.typo))?.styles}

		    ${mainSl} .msfbp-pinterest-profile {
                ${getBackgroundCSS(cssObj(safeBackground(background)))}; 
            }

			${mainSl} .msfbp-pinterest-profile .msfbp-name a span {
				${prop('color', css(name?.color))}
			}

			${mainSl} .msfbp-pinterest-profile .msfbp-about p {
				${prop('color', css(about?.color))}
			}

			${mainSl} .msfbp-pinterest-profile .msfbp-count-area span {
				${prop('color', css(countArea?.color))}
			}

			${mainSl} .msfbp-pinterest-profile .msfbp-follow-btn a {
				${getColorsCSS(cssObj(button?.colors))};
				${prop('padding', box(button?.padding?.desktop))}
				${getBorderCSS(cssObj(button?.border))};
			}

			${mainSl} .msfbp-pinterest-profile .msfbp-follow-btn a:hover {
				${getColorsCSS(cssObj(button?.hoverColors))};
			}

			@media (max-width: 768px) {
				${mainSl} .msfbp-pinterest-profile .msfbp-follow-btn a {
					${prop('padding', box(button?.padding?.tablet))}
				}
			}

			@media (max-width: 576px) { 
				${mainSl} .msfbp-pinterest-profile .msfbp-follow-btn a {
					${prop('padding', box(button?.padding?.mobile))}
				}
			}

			${mainSl} .msfbp-layout {
				${prop('grid-gap', `${css(rowGap, '0')} ${css(columnGap, '0')}`)}
			}

			${mainSl} .msfbp-default .msfbp-img-area{
				${prop('padding-top', ratio && `${ratio}%`)}
			}
			
			${mainSl} .msfbp-layout .msfbp-single-pin .msfbp-img-area::after {
				${prop('background', css(image?.overlyColor))}
			}

			${mainSl} .msfbp-layout .msfbp-single-pin .msfbp-img-area:hover::after {
				opacity: ${image?.isOverly == true ? 1 : 0};
			}

			${mainSl} .msfbp-layout .msfbp-single-pin .msfbp-img-area {
				${getBorderCSS(cssObj(image?.border))};
			}

			${mainSl} .msfbp-layout .msfbp-single-pin .msfbp-img-area:hover img {
				transform: scale(${image?.isTransform == true ? 1.05 : 1});
			}

	`}} />;
}
export default Style;