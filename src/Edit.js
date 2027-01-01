import { __ } from "@wordpress/i18n";
import { InnerBlocks, useBlockProps } from "@wordpress/block-editor";
import { useSelect, dispatch, withSelect } from "@wordpress/data";
import { instagram, pinterest, tiktok, twitter } from './utils/icons';
import ClipBoard from './ClipBoard';

const Edit = ({ clientId, currentPostId, CPTType }) => {

    const shortcode = `[msfbp-social-feeds id=${currentPostId}]`;
    const innerBlocks = useSelect((select) => select("core/block-editor").getBlock(clientId).innerBlocks);


    const insertBlockType = (type) => {
        const block = wp.blocks.createBlock(type);
        return dispatch("core/block-editor").insertBlock(block, 0, clientId);
    };

    if (!innerBlocks?.length) {
        return <div {...useBlockProps()}>

            {CPTType === "msfbp" && <ClipBoard shortcode={shortcode} />}

            <div className='msfbp-my-social-feeds'>

                <h2>{__('Select Your Social Feed Block', 'my-social-feeds')}</h2>
                <h3>{__('Choose from the following social feed blocks to get started', 'my-social-feeds')}</h3>

                <div className='msfbp-items-list'>
                    <div className='msfbp-item msfbp-choose-instagram' onClick={() => {
                        insertBlockType("bpifb/my-social-feeds");
                    }}>
                        <h3>{__('Instagram Feed', 'my-social-feeds')}</h3>
                        <p>{__('Display your Instagram posts and profile', 'my-social-feeds')}</p>
                        <div className='msfbp-icon'>{instagram("#e72c84")}</div>
                    </div>
                    <div className='msfbp-item msfbp-choose-tiktok' onClick={() => { insertBlockType("ttp/tiktok-player"); }}>
                        <h3>{__('TikTok Player', 'my-social-feeds')}</h3>
                        <p>{__('Display your TikTok videos and profile', 'my-social-feeds')}</p>
                        <div className='msfbp-icon'>{tiktok("#e72c84")}</div>
                    </div>
                    <div className='msfbp-item msfbp-choose-pinterest' onClick={() => {
                        insertBlockType("bpf/b-pinterest-feed");
                    }}>
                        <h3>{__('Pinterest Feed', 'my-social-feeds')}</h3>
                        <p>{__('Display Pinterest pins and profile', 'my-social-feeds')}</p>
                        <div className='msfbp-icon'>{pinterest("#e72c84")}</div>
                    </div>
                    <div className='msfbp-item msfbp-choose-twitter' onClick={() => {
                        insertBlockType("etf/twitter-feed");
                    }}>
                        <h3>{__('Twitter', 'my-social-feeds')}</h3>
                        <p>{__('Display a Twitter timeline, Follow button or Tweet button', 'my-social-feeds')}</p>
                        <div className='msfbp-icon'>{twitter("#e72c84")}</div>
                    </div>
                </div>
            </div>

            <InnerBlocks templateLock={false} allowedBlocks={["bpifb/my-social-feeds", "ttp/tiktok-player", "bpf/b-pinterest-feed", "etf/twitter-feed"]} renderAppender={() => false} />
        </div>
    }

    return <div {...useBlockProps()}>
        <InnerBlocks templateLock={false} allowedBlocks={["bpifb/my-social-feeds", "ttp/tiktok-player", "bpf/b-pinterest-feed", "etf/twitter-feed"]} />
    </div>
}

export default withSelect((select) => {
    const currentPostId = select('core/editor')?.getCurrentPostId?.(); // no such store on the Widgets screen
    const CPTType = select('core/editor')?.getCurrentPostType?.();
    return {
        currentPostId,
        CPTType
    };
})(Edit);