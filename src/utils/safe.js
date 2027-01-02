// A link from a remote answer is used only when it is an http(s) address; anything else (javascript:, data:) gives no link.
export const safeUrl = url => /^https?:\/\//i.test('string' === typeof url ? url : '') ? url : undefined;

// A new id for a feed on the page. The id in the page's HTML can be typed by an author, and the block's styles start with it:
// kept as it is, a typed box with the id of the header would style the header.
export const ownId = (el, prefix) => {
	let n = 1;
	while (document.getElementById(`${prefix}-${n}`)) {
		n++;
	}
	el.id = `${prefix}-${n}`;
	return el.id;
};

// The block's data-attributes, or null when they are missing or are not valid JSON (the element is then skipped).
export const parseAttributes = el => {
	try {
		const attributes = el?.dataset?.attributes ? JSON.parse(el.dataset.attributes) : null;
		return attributes && 'object' === typeof attributes && !Array.isArray(attributes) ? attributes : null;
	} catch {
		return null;
	}
};
