import { ajaxUrl, nonce } from '../../utils/data';

// Accounts saved by the older Instagram Feed plugin (option ifbData). Empty when there are none, so the block's own token is used.
export const fetchTransientData = async () => {
	try {
		const res = await fetch(ajaxUrl(), { method: 'POST', body: new URLSearchParams({ action: 'msfbp_instagram_legacy_feed' }), credentials: 'same-origin' });
		const json = await res.json();

		return json?.data || {};
	} catch {
		return {};
	}
};

// Profile and media come from the server, which keeps the token: the page sends its reference, the editor sends the token's id (or an older block's token) with a nonce.
export const fetchInstagramFeed = async ({ ref = '', id = '', token = '', cacheTime = '', cacheTimePeriod = '' }) => {
	const body = new URLSearchParams({ action: 'msfbp_instagram_feed', ref, id, token, cacheTime: cacheTime ?? '', cacheTimePeriod: cacheTimePeriod ?? '' });
	if ((id || token) && nonce('authorization')) {
		body.append('nonce', nonce('authorization'));
	}

	const res = await fetch(ajaxUrl(), { method: 'POST', body, credentials: 'same-origin' });
	const json = await res.json();

	return json?.success ? json.data : {};
}
