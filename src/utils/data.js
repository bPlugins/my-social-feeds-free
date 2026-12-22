// window.msfbpData, printed by PHP with the block scripts (MSFBP_Plugin::registerScriptData in my-social-feeds.php).
const data = () => window.msfbpData || {};

export const ajaxUrl = () => data().ajaxUrl || '';

// video, pinterest; in the editor and the dashboard also tiktok, tiktokConnect and authorization
export const nonce = (key) => data().nonces?.[key] || '';

// A URL in wp-admin, e.g. adminUrl('edit.php?post_type=msfbp')
export const adminUrl = (path = '') => (data().adminUrl || '') + path;

// The dashboard's Pricing tab for admins, the public pricing page for other editors
export const pricingUrl = () => data().pricingUrl || 'https://bplugins.com/products/my-social-feeds/pricing/';
