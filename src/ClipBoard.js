import { __ } from '@wordpress/i18n';
import { useState } from "react";

const ClipBoard = ({ shortcode }) => {
    const [hasCopied, setHasCopied] = useState(false);

    const copyText = async (text) => {
        // Modern Clipboard API — only available in a secure context (https or literal localhost).
        if (navigator.clipboard && window.isSecureContext) {
            try {
                await navigator.clipboard.writeText(text);
                return true;
            } catch (err) {
                // fall through to the legacy method below
            }
        }

        // Legacy fallback — works on plain http (e.g. http://site.local).
        try {
            const textarea = document.createElement("textarea");
            textarea.value = text;
            textarea.setAttribute("readonly", "");
            textarea.style.position = "fixed";
            textarea.style.top = "-9999px";
            textarea.style.left = "-9999px";
            document.body.appendChild(textarea);
            textarea.focus();
            textarea.select();
            const ok = document.execCommand("copy");
            document.body.removeChild(textarea);
            return ok;
        } catch (err) {
            return false;
        }
    };

    const handleCopy = async () => {
        const ok = await copyText(shortcode);
        if (ok) {
            setHasCopied(true);
            setTimeout(() => setHasCopied(false), 2000);
        }
    };

    return (
        <section className="msfbp-clip-board">
            <div className="msfbp-clip-wrapper">
                <p className="msfbp-clip-board__label">{__('Copy this shortcode and paste it into your post, page, or text widget content', 'my-social-feeds')}</p>
                <button type="button" className={`msfbp-clip-board__btn${hasCopied ? " msfbp-is-copied" : ""}`} onClick={handleCopy}>
                    <code className="msfbp-clip-board__code">{shortcode}</code>
                    <span className="msfbp-clip-board__action">
                        {hasCopied ? (
                            <>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M20 6 9 17l-5-5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                                {__('Copied!', 'my-social-feeds')}
                            </>
                        ) : (
                            <>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <rect x="9" y="9" width="11" height="11" rx="2" stroke="currentColor" strokeWidth="1.8" />
                                    <path d="M5 15V5a2 2 0 0 1 2-2h10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                                </svg>
                                {__('Copy', 'my-social-feeds')}
                            </>
                        )}
                    </span>
                </button>
            </div>
        </section>
    );
};

export default ClipBoard;
