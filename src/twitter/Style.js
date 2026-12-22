import { getBorderCSS, getColorsCSS, getMultiShadowCSS, getTypoCSS, getBoxCSS } from '../../../bpl-tools/utils/getCSS';
import { css, cssId, prop } from '../utils/css';

const Style = ({ attributes, id }) => {
	const { alignment, button, border, shadow } = attributes;
	const { icon, typo, colors, padding } = button || {};
	const align = ['left', 'center', 'right', 'justify'].includes(alignment) ? alignment : '';

	const mainSl = `#${cssId(id)}`;
	const blockSl = `${mainSl} .etfTwitterFeed`;

	return <style dangerouslySetInnerHTML={{
		__html: `
		${getTypoCSS(`${blockSl} .etfButton`, typo)?.styles}

		${mainSl}{
			${prop('text-align', align)}
		}
		${blockSl}{
			${prop('text-align', align)}
		}
		${blockSl} .etfButton{
		    ${getColorsCSS(colors)}
			padding: ${getBoxCSS(padding)};
			
		}
		${blockSl} .etfButton svg{
			width: ${css(icon?.width, '20px')};
			height: ${css(icon?.height, '20px')};
		}
		${blockSl} iframe, ${blockSl} .etfButton{
			${getBorderCSS(border)}
			box-shadow: ${getMultiShadowCSS(shadow)};
		}
	`}} />;
}
export default Style;