import { sanitizeCSSValue } from '../../../bpl-tools/utils/common';

// Whether ( ) and [ ] close in the order they open and no quote is left open, so a value cannot cut off the rest of the
// block's <style>. Quotes are allowed (in pairs) only where a font name may hold them.
const balanced = (value, quotes = false) => {
	const open = [];
	for (const ch of value) {
		if ('(' === ch || '[' === ch) {
			open.push(ch);
		} else if (')' === ch || ']' === ch) {
			if (open.pop() !== (')' === ch ? '(' : '[')) return false;
		}
	}
	if (open.length) return false;
	if (!quotes) return !/['"]/.test(value);

	return 0 === (value.match(/"/g) || []).length % 2 && 0 === (value.match(/'/g) || []).length % 2;
};

// For the blocks' <style>: saved attributes are never changed, a value that is not plain CSS is only left out.
export const css = (value, fallback = '') => {
	const clean = sanitizeCSSValue(value);
	return clean && balanced(clean) ? clean : fallback;
};

// A setting object (colors, border, typography, shadow, spacing, background) for the bpl-tools CSS helpers: a copy in which
// every text value with unbalanced brackets or an open quote is empty, so the helper leaves it out. Numbers stay.
export const cssObj = value => {
	if (Array.isArray(value)) return value.map(cssObj);
	if ('string' === typeof value) return balanced(value) ? value : '';
	if (!value || 'object' !== typeof value) return value;

	return Object.fromEntries(Object.entries(value).map(([key, val]) => [key, 'fontFamily' === key && 'string' === typeof val ? (balanced(val, true) ? val : '') : cssObj(val)]));
};

// A box (padding) saved as a string or as top/right/bottom/left sides; a missing or invalid side is 0
export const box = value => {
	if ('string' === typeof value) return css(value);
	if (!value || 'object' !== typeof value || Array.isArray(value)) return '';

	const sides = ['top', 'right', 'bottom', 'left'];
	if (sides.every(side => !value[side])) return '';

	return sides.map(side => css(value[side], '0')).join(' ');
};

// An element id for a selector: letters, digits, - and _ only
export const cssId = value => String(value ?? '').replace(/[^\w-]/g, '');

// "name: value;", or nothing when the value is empty or was left out
export const prop = (name, value) => value || 0 === value ? `${name}: ${value};` : '';

// A background for getBackgroundCSS: an image is kept only when its URL is a plain http(s) address that cannot end the CSS
// string (no \ ; { } < > quotes, brackets or spaces). Any other image is left out; the saved value is not changed.
const SAFE_IMAGE_URL = /^https?:\/\/[^\s'"()\\;{}<>]+$/i;
export const safeBackground = bg => {
	if (!bg || 'object' !== typeof bg || 'image' !== bg.type) return bg;
	return SAFE_IMAGE_URL.test(bg.image?.url || '') ? bg : { ...bg, image: { ...bg.image, url: '' } };
};
