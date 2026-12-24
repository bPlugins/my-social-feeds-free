import { getBorderCSS, getColorsCSS, getMultiShadowCSS, getTypoCSS } from '../../../bpl-tools/utils/getCSS';
import { box, css, cssId, prop } from '../utils/css';

const Style = ({ attributes, id }) => {
	const { alignment, button, border, shadow } = attributes;
	const { icon, typo, colors, padding } = button || {};
	const align = ['left', 'center', 'right', 'justify'].includes(alignment) ? alignment : '';

	const mainSl = `#${cssId(id)}`;
	const blockSl = `${mainSl} .msfbp-twitter-feed`;

	return <style dangerouslySetInnerHTML={{
		__html: `
		${getTypoCSS(`${blockSl} .msfbp-twitter-button`, typo)?.styles}

		${mainSl}{
			${prop('text-align', align)}
		}
		${blockSl}{
			${prop('text-align', align)}
		}
		${blockSl} .msfbp-twitter-button{
		    ${getColorsCSS(colors)}
			${prop('padding', box(padding))}
			
		}
		${blockSl} .msfbp-twitter-button svg{
			width: ${css(icon?.width, '20px')};
			height: ${css(icon?.height, '20px')};
		}
		${blockSl} iframe, ${blockSl} .msfbp-twitter-button{
			${getBorderCSS(border)}
			box-shadow: ${getMultiShadowCSS(shadow)};
		}
	`}} />;
}
export default Style;