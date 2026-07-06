import { __ } from '@wordpress/i18n';
import { PanelBody, PanelRow, ToggleControl, __experimentalNumberControl as NumberControl, TextControl } from '@wordpress/components';
import { InlineMediaUpload, Label, Notice } from '../../../../../../../bpl-tools/Components';
import { BControlPro } from '../../../../../../../bpl-tools/ProControls';

const Elements = ({ attributes, setAttributes, isPremium, setProModalOpen, updateObj, isBusiness }) => {

    const { isProfile, profileImg, isFollowBtn, isFollowBtnInFooter, isRemCaptionHash, captionLength, isLoadMore, isCaption, profileInfo, loadMore } = attributes;
    const { isFollowers, isFollows, isName, name, isBio, bio, followBtnText } = profileInfo || {};

    console.log(followBtnText);


    return <>
        <PanelBody className='bPlPanelBody' title={__('Profile', 'my-social-feeds')}>
            <ToggleControl label={__('Show Profile', 'my-social-feeds')} checked={isProfile} onChange={val => setAttributes({ isProfile: val })} />

            {isProfile && <>
                <Notice status='premium' isIcon={true}>{__('Show Name, Enter Name, Show Biography, and Enter Biography settings are available in the Premium version.', 'my-social-feeds')}</Notice>
            </>}
        </PanelBody>


        <PanelBody className='bPlPanelBody' title={__('Follow Button', 'my-social-feeds')} initialOpen={false}>
            <ToggleControl label={__('Show Follow Button', 'my-social-feeds')} checked={isFollowBtn}
                onChange={val => setAttributes({ isFollowBtn: val })} />

            {isFollowBtn && <ToggleControl className='mt10' label={__('Follow Button In Footer', 'my-social-feeds')} checked={isFollowBtnInFooter} onChange={val => setAttributes({ isFollowBtnInFooter: val })} />}

            {isFollowBtn && <TextControl className='mt10' label={__('Follow Button Text', 'my-social-feeds')} value={followBtnText}
                onChange={val => setAttributes({ profileInfo: { ...profileInfo, followBtnText: val } })} />}
        </PanelBody>


        <PanelBody className='bPlPanelBody' title={__('Caption', 'my-social-feeds')} initialOpen={false}>
            <ToggleControl label={__('Show Caption', 'my-social-feeds')} checked={isCaption} onChange={val => setAttributes({ isCaption: val })} />

            {isCaption && <>


                <Notice status='premium' isIcon={true}>{__('Remove caption hashtag, caption length settings are available in the Premium version.', 'my-social-feeds')}</Notice>
            </>}
        </PanelBody>


        <PanelBody className='bPlPanelBody' title={__('Load More Button', 'my-social-feeds')} initialOpen={false}>
            <ToggleControl label={__('Show Load More', 'my-social-feeds')} checked={isLoadMore}
                onChange={val => setAttributes({ isLoadMore: val })} />
            <TextControl className='mt10' label={__('Load More Text', 'my-social-feeds')} value={loadMore?.text}
                onChange={val => setAttributes({ loadMore: { ...loadMore, text: val } })} />
        </PanelBody>
    </>
}
export default Elements;