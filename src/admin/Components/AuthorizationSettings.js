import { __ } from '@wordpress/i18n';
import { useEffect, useState } from "react";
import InstagramSettings from './pages/InstagramSettings';
import TikTokSettings from './pages/TikTokSettings';
import { instagram, tiktok } from '../../utils/icons';
import { ajaxUrl, nonce } from '../../utils/data';


const AuthorizationSettings = () => {
    const [screen, setScreen] = useState("main");
    const [tokens, setTokens] = useState([]);
    const [loading, setLoading] = useState(false);
    const [accounts, setAccounts] = useState([]);

    const tabs = [
        { name: __('Instagram', 'my-social-feeds'), icon: instagram("#000"), screen: "instagram", accounts: tokens.length },
        { name: __('TikTok', 'my-social-feeds'), icon: tiktok("#000"), screen: "tiktok", accounts: accounts.length },
    ];

    // Fetch Tokens All 
    const fetchTokens = async () => {
        try {
            setLoading(true);
            const res = await fetch(
                `${ajaxUrl()}?action=msfbp-get-instagram-access-token&nonce=${nonce('authorization')}`
            );
            const json = await res.json();
            setTokens(json?.success && Array.isArray(json.data) ? json.data : []);
        } catch {
            setTokens([]);
        } finally {
            setLoading(false);
        }
    };

    const fetchAccounts = async () => {
        setLoading(true);
        try {
            const res = await fetch(`${ajaxUrl()}?action=msfbp_tiktok_accounts&nonce=${nonce('video')}`);
            const json = await res.json();
            setAccounts(json?.success && Array.isArray(json.data) ? json.data : []);
        } catch {
            setAccounts([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTokens();
        fetchAccounts();
    }, []);

    const instagramProps = {
        tokens,
        setTokens,
        loading,
        setLoading,
        fetchTokens
    }

    const tiktokProps = {
        accounts,
        setAccounts,
        loading,
        setLoading,
        fetchAccounts
    }

    return (
        <div className="bPlDashboardBox msfbp-configure-main">
            <h1 className='msfbp-header-title'>{__('Accounts', 'my-social-feeds')}</h1>
            {screen === "main" && (
                <div className="msfbp-tab-smart-grid">
                    {tabs.map((tab) => (
                        <div key={tab.name} className="msfbp-smart-card" onClick={() => setScreen(tab.screen)}>

                            <div className="msfbp-card-top-right">
                                {tab.accounts > 0 ? (
                                    <>
                                        <span className="msfbp-status-chip msfbp-connected">
                                            {__('Connected', 'my-social-feeds')}
                                        </span>
                                        <span className="msfbp-account-count-badge">{tab.accounts}</span>
                                    </>
                                ) : (
                                    <span className="msfbp-status-chip msfbp-not-connected">
                                        {__('Not connected', 'my-social-feeds')}
                                    </span>
                                )}
                            </div>

                            <div className="msfbp-card-icon">{tab.icon}</div>
                            <h3>{tab.name}</h3>
                            <p>{__('Click to configure your', 'my-social-feeds')} {tab.name} {__('account.', 'my-social-feeds')}</p>

                        </div>
                    ))}
                </div>
            )}

            {screen === "instagram" && (
                <InstagramSettings {...instagramProps} onBack={() => setScreen("main")} />
            )}
            {screen === "tiktok" && (
                <TikTokSettings {...tiktokProps} onBack={() => setScreen("main")} />
            )}
        </div>
    );
};
export default AuthorizationSettings;


export function getDataParamsFromUrl() {

    const params = new URLSearchParams(window.location.search);
    const dataParam = params.get('isCloseModal');


    return dataParam ? dataParam : null;

}