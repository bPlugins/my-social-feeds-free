const $ = jQuery;

export const fetchTransientData = () => new Promise((resolve, reject) => {
	$.ajax({
		url: ifbLocal?.ajaxURL,
		type: 'POST',
		data: {
			action: 'ifbAjaxRequest'
		},
		success: res => resolve(res?.data),
		error: err => reject(err)
	});
});




// Profile and media come from the server, which keeps the token: the page sends its reference, the editor sends the token with a nonce.
export const fetchInstagramFeed = async ({ ref = '', token = '', cacheTime = '', cacheTimePeriod = '' }) => {
	const body = new URLSearchParams({ action: 'msfbp_instagram_feed', ref, token, cacheTime: cacheTime ?? '', cacheTimePeriod: cacheTimePeriod ?? '' });
	if (token && window.msfAuthorization?.nonce) {
		body.append('nonce', window.msfAuthorization.nonce);
	}

	const res = await fetch(ifbLocal?.ajaxURL, { method: 'POST', body, credentials: 'same-origin' });
	const json = await res.json();

	return json?.success ? json.data : {};
}
