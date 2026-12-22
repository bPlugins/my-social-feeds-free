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

			${getTypoCSS(`${mainSl} .profile .followBtn a`, button?.typo)?.styles}
			${getTypoCSS(`${mainSl} .profile .count-area span`, countArea?.typo)?.styles}
			${getTypoCSS(`${mainSl} .profile .about p`, about?.typo)?.styles}
			${getTypoCSS(`${mainSl} .profile .name a span`, name?.typo)?.styles}

		    ${mainSl} .profile {
                ${getBackgroundCSS(background)}; 
            }

			${mainSl} .profile .name a span {
				${prop('color', css(name?.color))}
			}

			${mainSl} .profile .about p {
				${prop('color', css(about?.color))}
			}

			${mainSl} .profile .count-area span {
				${prop('color', css(countArea?.color))}
			}

			${mainSl} .profile .followBtn a {
				${getColorsCSS(button?.colors)};
				${prop('padding', box(button?.padding?.desktop))}
				${getBorderCSS(button?.border)};
			}

			${mainSl} .profile .followBtn a:hover {
				${getColorsCSS(button?.hoverColors)};
			}

			@media (max-width: 768px) {
				${mainSl} .profile .followBtn a {
					${prop('padding', box(button?.padding?.tablet))}
				}
			}

			@media (max-width: 576px) { 
				${mainSl} .profile .followBtn a {
					${prop('padding', box(button?.padding?.mobile))}
				}
			}

			${mainSl} .layout {
				${prop('grid-gap', `${css(rowGap, '0')} ${css(columnGap, '0')}`)}
			}

			${mainSl} .default .imgArea{
				${prop('padding-top', ratio && `${ratio}%`)}
			}
			
			${mainSl} .layout .single-pin .imgArea::after {
				${prop('background', css(image?.overlyColor))}
			}

			${mainSl} .layout .single-pin .imgArea:hover::after {
				opacity: ${image?.isOverly == true ? 1 : 0};
			}

			${mainSl} .layout .single-pin .imgArea {
				${getBorderCSS(image?.border)};
			}

			${mainSl} .layout .single-pin .imgArea:hover img {
				transform: scale(${image?.isTransform == true ? 1.05 : 1});
			}

	`}} />;
}
export default Style;