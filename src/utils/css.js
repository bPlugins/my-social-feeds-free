import { sanitizeCSSValue } from '../../../bpl-tools/utils/common';

// For the blocks' <style>: saved attributes are never changed, a value that is not plain CSS is only left out.
export const css = (value, fallback = '') => sanitizeCSSValue(value) || fallback;

// A box (padding) saved as an object of sides or as a string, each side checked
export const box = value => {
	if ('string' === typeof value) return css(value);
	if (!value || 'object' !== typeof value) return '';

	return Object.values(value).map(side => css(side)).filter(Boolean).join(' ');
};

// An element id for a selector: letters, digits, - and _ only
export const cssId = value => String(value ?? '').replace(/[^\w-]/g, '');

// "name: value;", or nothing when the value is empty or was left out
export const prop = (name, value) => value || 0 === value ? `${name}: ${value};` : '';
