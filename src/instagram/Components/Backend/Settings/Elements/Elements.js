import { __ } from '@wordpress/i18n';
import { PanelBody, ToggleControl, TextControl } from '@wordpress/components';

const Elements = ({ attributes, setAttributes, }) => {

    const { isLink, isLinkNewTab, isProfile, isFollowBtn, isFollowBtnInFooter, isLoadMore, isCaption, profileInfo, loadMore } = attributes;
    const { followBtnText } = profileInfo || {};


    return <>
        <PanelBody className='bPlPanelBody' title={__('Gallery Item', 'my-social-feeds')}>
            <ToggleControl label={__('Open the post on Instagram', 'my-social-feeds')} checked={isLink} onChange={val => setAttributes({ isLink: val })} />

            {isLink && <ToggleControl className='bPlMT10' label={__('Open in a new tab', 'my-social-feeds')} checked={isLinkNewTab} onChange={val => setAttributes({ isLinkNewTab: val })} />}
        </PanelBody>

        <PanelBody className='bPlPanelBody' title={__('Profile', 'my-social-feeds')} initialOpen={false}>
            <ToggleControl label={__('Show Profile', 'my-social-feeds')} checked={isProfile} onChange={val => setAttributes({ isProfile: val })} />
        </PanelBody>


        <PanelBody className='bPlPanelBody' title={__('Follow Button', 'my-social-feeds')} initialOpen={false}>
            <ToggleControl label={__('Show Follow Button', 'my-social-feeds')} checked={isFollowBtn}
                onChange={val => setAttributes({ isFollowBtn: val })} />

            {isFollowBtn && <ToggleControl className='bPlMT10' label={__('Follow Button In Footer', 'my-social-feeds')} checked={isFollowBtnInFooter} onChange={val => setAttributes({ isFollowBtnInFooter: val })} />}

            {isFollowBtn && <TextControl className='bPlMT10' label={__('Follow Button Text', 'my-social-feeds')} value={followBtnText}
                onChange={val => setAttributes({ profileInfo: { ...profileInfo, followBtnText: val } })} />}
        </PanelBody>


        <PanelBody className='bPlPanelBody' title={__('Caption', 'my-social-feeds')} initialOpen={false}>
            <ToggleControl label={__('Show Caption', 'my-social-feeds')} checked={isCaption} onChange={val => setAttributes({ isCaption: val })} />
        </PanelBody>


        <PanelBody className='bPlPanelBody' title={__('Load More Button', 'my-social-feeds')} initialOpen={false}>
            <ToggleControl label={__('Show Load More', 'my-social-feeds')} checked={isLoadMore}
                onChange={val => setAttributes({ isLoadMore: val })} />
            <TextControl className='bPlMT10' label={__('Load More Text', 'my-social-feeds')} value={loadMore?.text}
                onChange={val => setAttributes({ loadMore: { ...loadMore, text: val } })} />
        </PanelBody>
    </>
}
export default Elements;