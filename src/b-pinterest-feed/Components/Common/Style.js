import { getBackgroundCSS, getBorderCSS, getColorsCSS, getTypoCSS } from '../../../../../bpl-tools/utils/getCSS';
import { ratioCheck } from '../../utils/functions';
import { box, css, cssId, prop } from '../../../utils/css';

const Style = ({ attributes, eleId }) => {
	const { profileWrapper, name, about, countArea, button, columnGap, rowGap, pinCoverImage, image } = attributes;
	const { background } = profileWrapper || {};

	const ratio = css(ratioCheck(String(pinCoverImage?.ratio || '9:16')));

	const mainSl = `#${cssId(eleId)}`;
	return <style dangerouslySetInnerHTML={{
		__html: `

			${getTypoCSS(`${mainSl} .msfbp-pinterest-profile .followBtn a`, button?.typo)?.styles}
			${getTypoCSS(`${mainSl} .msfbp-pinterest-profile .count-area span`, countArea?.typo)?.styles}
			${getTypoCSS(`${mainSl} .msfbp-pinterest-profile .msfbp-about p`, about?.typo)?.styles}
			${getTypoCSS(`${mainSl} .msfbp-pinterest-profile .msfbp-name a span`, name?.typo)?.styles}

		    ${mainSl} .msfbp-pinterest-profile {
                ${getBackgroundCSS(background)}; 
            }

			${mainSl} .msfbp-pinterest-profile .msfbp-name a span {
				${prop('color', css(name?.color))}
			}

			${mainSl} .msfbp-pinterest-profile .msfbp-about p {
				${prop('color', css(about?.color))}
			}

			${mainSl} .msfbp-pinterest-profile .count-area span {
				${prop('color', css(countArea?.color))}
			}

			${mainSl} .msfbp-pinterest-profile .followBtn a {
				${getColorsCSS(button?.colors)};
				${prop('padding', box(button?.padding?.desktop))}
				${getBorderCSS(button?.border)};
			}

			${mainSl} .msfbp-pinterest-profile .followBtn a:hover {
				${getColorsCSS(button?.hoverColors)};
			}

			@media (max-width: 768px) {
				${mainSl} .msfbp-pinterest-profile .followBtn a {
					${prop('padding', box(button?.padding?.tablet))}
				}
			}

			@media (max-width: 576px) { 
				${mainSl} .msfbp-pinterest-profile .followBtn a {
					${prop('padding', box(button?.padding?.mobile))}
				}
			}

			${mainSl} .msfbp-layout {
				${prop('grid-gap', `${css(rowGap, '0')} ${css(columnGap, '0')}`)}
			}

			${mainSl} .msfbp-default .imgArea{
				${prop('padding-top', ratio && `${ratio}%`)}
			}
			
			${mainSl} .msfbp-layout .single-pin .imgArea::after {
				${prop('background', css(image?.overlyColor))}
			}

			${mainSl} .msfbp-layout .single-pin .imgArea:hover::after {
				opacity: ${image?.isOverly == true ? 1 : 0};
			}

			${mainSl} .msfbp-layout .single-pin .imgArea {
				${getBorderCSS(image?.border)};
			}

			${mainSl} .msfbp-layout .single-pin .imgArea:hover img {
				transform: scale(${image?.isTransform == true ? 1.05 : 1});
			}

	`}} />;
}
export default Style;