// A link from a remote answer is used only when it is an http(s) address; anything else (javascript:, data:) gives no link.
export const safeUrl = url => /^https?:\/\//i.test('string' === typeof url ? url : '') ? url : undefined;

// The block's data-attributes, or null when they are missing or are not valid JSON (the element is then skipped).
export const parseAttributes = el => {
	try {
		const attributes = el?.dataset?.attributes ? JSON.parse(el.dataset.attributes) : null;
		return attributes && 'object' === typeof attributes && !Array.isArray(attributes) ? attributes : null;
	} catch {
		return null;
	}
};
