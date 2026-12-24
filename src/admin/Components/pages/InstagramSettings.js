import { __ } from '@wordpress/i18n';
import { useEffect, useState } from 'react';
import BackBtn from './Elements/BackBtn';
import Table from './Elements/Table';
import { minus, plus } from '../../../utils/icons';
import { ajaxUrl, nonce } from '../../../utils/data';

const InstagramSettings = ({ onBack, fetchTokens, setLoading, setTokens, tokens, loading }) => {
    const [accessToken, setAccessToken] = useState({ label: "", value: "" });
    const [showInputBox, setShowInputBox] = useState(false);
    const [successMsg, setSuccessMsg] = useState("");
    const [errorMsg, setErrorMsg] = useState("");


    useEffect(() => {
        fetchTokens();
    }, []);



    // Save Token
    const handleSaveToken = async () => {
        setErrorMsg("");
        try {
            setLoading(true);

            // POST: the token stays out of the address, so it is not written to the server's access log.
            const res = await fetch(ajaxUrl(), {
                method: 'POST',
                credentials: 'same-origin',
                body: new URLSearchParams({ action: 'msfbp-set-instagram-access-token', nonce: nonce('authorization'), label: accessToken?.label || '', value: accessToken?.value || '' }),
            });

            const data = await res.json();

            if (data?.success) {
                setSuccessMsg(__('Token saved successfully!', 'my-social-feeds'));
                setAccessToken({ label: "", value: "" });
                fetchTokens();

                // 1 sec পরে input box hide + message hide
                setTimeout(() => {
                    setShowInputBox(false);
                    setSuccessMsg("");
                }, 1000);
            } else {
                setErrorMsg(__('The token could not be saved. Please try again.', 'my-social-feeds'));
            }

        } catch {
            setErrorMsg(__('The token could not be saved. Please try again.', 'my-social-feeds'));
        } finally {
            setLoading(false);
        }
    };


    // Feeds are kept on the server for the block's cache time (up to 7 days): this loads them again from Instagram.
    const handleClearCache = async () => {
        setErrorMsg("");
        setSuccessMsg("");
        try {
            const res = await fetch(ajaxUrl(), {
                method: 'POST',
                credentials: 'same-origin',
                body: new URLSearchParams({ action: 'msfbp_instagram_clear_cache', nonce: nonce('authorization') }),
            });
            const data = await res.json();
            if (data?.success) {
                setSuccessMsg(__('Cache cleared. Feeds load again from Instagram.', 'my-social-feeds'));
            } else {
                setErrorMsg(__('The cache could not be cleared. Please try again.', 'my-social-feeds'));
            }
        } catch {
            setErrorMsg(__('The cache could not be cleared. Please try again.', 'my-social-feeds'));
        }
    };

    // Delete
    const handleDeleteToken = async (index) => {
        setErrorMsg("");
        try {
            const res = await fetch(ajaxUrl(), {
                method: 'POST',
                credentials: 'same-origin',
                body: new URLSearchParams({ action: 'msfbp-delete-instagram-access-token', nonce: nonce('authorization'), index: String(index) }),
            });
            const data = await res.json();
            if (data?.success) {
                setTokens((prev) => prev.filter((_, i) => i !== index));
            } else {
                setErrorMsg(__('The token could not be deleted. Please try again.', 'my-social-feeds'));
            }
        } catch {
            setErrorMsg(__('The token could not be deleted. Please try again.', 'my-social-feeds'));
        }
    };

    return (
        <div className="msfbp-settings-page msfbp-ig-settings-wrapper">
            <BackBtn onBack={onBack} />

            <div className="msfbp-ig-settings-card">
                <div className="msfbp-ig-settings-header">
                    <h2>{__('Instagram Settings', 'my-social-feeds')}</h2>
                    {loading ? <span className="msfbp-ig-badge"> {__('Loading...', 'my-social-feeds')}</span> :
                        <button className="msfbp-ig-add-btn" onClick={() => setShowInputBox(!showInputBox)}>
                            {showInputBox ? minus : plus}
                        </button>}
                </div>

                {/* save token html  */}
                {showInputBox &&
                    <div className="msfbp-ig-input-row">
                        <input type="text" className="msfbp-ig-input" placeholder={__('Label here...', 'my-social-feeds')} value={accessToken?.label} onChange={(e) => setAccessToken({ ...accessToken, label: e.target.value })} />
                        <p className="msfbp-ig-help-text">{__('This name is only for your reference. It helps you identify the token later.', 'my-social-feeds')}</p>

                        <input type="password" autoComplete="off" className="msfbp-ig-input" placeholder={__('Access token...', 'my-social-feeds')} value={accessToken?.value} onChange={(e) => setAccessToken({ ...accessToken, value: e.target.value })} />
                        <p className="msfbp-ig-help-text">
                            {__('Paste your Instagram access token here. This token is required to fetch feeds.', 'my-social-feeds')}{' '}
                            <a href="https://developers.facebook.com/docs/instagram-platform/instagram-api-with-instagram-login/get-started" target="_blank" rel="noreferrer">{__('Learn how to get it.', 'my-social-feeds')}</a>
                        </p>
                        <button className="msfbp-ig-btn msfbp-ig-btn-primary" onClick={handleSaveToken}>{__('Save', 'my-social-feeds')}</button>
                    </div>}
                {successMsg && <div className="msfbp-ig-success-msg" role="status">{successMsg}</div>}
                {errorMsg && <div className="msfbp-ig-error-msg" role="alert">{errorMsg}</div>}
                {!showInputBox && <>
                    <Table blockType="instagram" ValueName={__('Access Token', 'my-social-feeds')} tokens={tokens} handleDeleteToken={handleDeleteToken} />
                    {tokens?.length > 0 && <button type="button" className="msfbp-ig-btn" onClick={handleClearCache}>{__('Clear feed cache', 'my-social-feeds')}</button>}
                </>}
            </div>
        </div>
    );
};
export default InstagramSettings;
