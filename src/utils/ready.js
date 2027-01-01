// Runs fn when the page is ready, also when this script is loaded after that (optimizers that delay scripts).
export const onReady = fn => {
	if ('loading' === document.readyState) {
		document.addEventListener('DOMContentLoaded', fn);
	} else {
		queueMicrotask(fn); // after the rest of this script: fn uses components declared below the call
	}
};
