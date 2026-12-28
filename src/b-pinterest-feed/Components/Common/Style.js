import { getBackgroundCSS, getBorderCSS, getColorsCSS, getTypoCSS } from '../../../../../bpl-tools/utils/getCSS';
import { ratioCheck } from '../../utils/functions';
import { box, css, cssId, prop, safeBackground } from '../../../utils/css';

const Style = ({ attributes, eleId }) => {
	const { profileWrapper, name, about, countArea, button, columnGap, rowGap, pinCoverImage, image } = attributes;
	const { background } = profileWrapper || {};

	const ratio = css(ratioCheck(String(pinCoverImage?.ratio || '9:16')));

	const mainSl = `#${cssId(eleId)}`;
	return <style dangerouslySetInnerHTML={{
		__html: `

			${getTypoCSS(`${mainSl} .msfbp-pinterest-profile .msfbp-follow-btn a`, button?.typo)?.styles}
			${getTypoCSS(`${mainSl} .msfbp-pinterest-profile .msfbp-count-area span`, countArea?.typo)?.styles}
			${getTypoCSS(`${mainSl} .msfbp-pinterest-profile .msfbp-about p`, about?.typo)?.styles}
			${getTypoCSS(`${mainSl} .msfbp-pinterest-profile .msfbp-name a span`, name?.typo)?.styles}

		    ${mainSl} .msfbp-pinterest-profile {
                ${getBackgroundCSS(safeBackground(background))}; 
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
				${getColorsCSS(button?.colors)};
				${prop('padding', box(button?.padding?.desktop))}
				${getBorderCSS(button?.border)};
			}

			${mainSl} .msfbp-pinterest-profile .msfbp-follow-btn a:hover {
				${getColorsCSS(button?.hoverColors)};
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
				${getBorderCSS(image?.border)};
			}

			${mainSl} .msfbp-layout .msfbp-single-pin .msfbp-img-area:hover img {
				transform: scale(${image?.isTransform == true ? 1.05 : 1});
			}

	`}} />;
}
export default Style;