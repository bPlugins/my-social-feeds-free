import { ColorsControl as BplColorsControl } from '../../../bpl-tools/Components';
import { css } from './css';

// The bpl-tools control shows the saved colours as a CSS background, so it gets checked copies; a value that is not plain CSS shows as empty. Saved attributes change only when the user picks a colour.
const ColorsControl = ({ value, ...props }) => {
	const shown = value && 'object' === typeof value ? { ...value } : value;

	if (shown && 'object' === typeof shown) {
		['color', 'bg', 'gradient'].forEach(key => {
			if (key in shown) shown[key] = css(shown[key]);
		});
	}

	return <BplColorsControl {...props} value={shown} />;
};
export default ColorsControl;
