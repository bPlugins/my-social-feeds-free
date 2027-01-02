import { useState } from 'react';
import { __ } from '@wordpress/i18n';
import { PanelBody, PanelRow, ToggleControl, SelectControl, RangeControl, Button, __experimentalUnitControl as UnitControl, Spinner } from '@wordpress/components';
import { HelpPanel, Label } from '../../../../../../../bpl-tools/Components';
import { BDevice } from '../../../../../../../bpl-tools/Components/Deprecated';
import InsertFeeds from '../../../../../../src/utils/InsertFeeds';

import options from '../../../../utils/options';
const { emUnit, perUnit, pxUnit } = options;

const General = ({ attributes, setAttributes, videosLists, handleCacheClear, clientId, accounts, loading }) => {
    const { isProfile, isVideos, videoCoverImage, isLike, isComment, isView, isProfileImg, isBtn, columns, columnGap, rowGap, isDisplayName, isShareBtn, isFollowing, isFollowers, isTotalLike, isBio, selectedAccountId } = attributes;

    const [feedDevice, setFeedDevice] = useState('desktop');
    const [device, setDevice] = useState('desktop');

    return <>
        <HelpPanel slug="my-social-feeds" docsLink="https://bplugins.com/docs/my-social-feeds/" />

        <InsertFeeds blockType={"ttp/tiktok-player"} clientId={clientId} />

        {/* Only administrators get the account list. */}
        {accounts?.length > 0 && <PanelBody className='bPlPanelBody' title={__('Select Account', 'my-social-feeds')}>
            <div className='msfbp-authorization'>

                <SelectControl value={selectedAccountId || ''}
                    options={[
                        { label: __('Choose Account', 'my-social-feeds'), value: '' },
                        ...accounts.map(acc => ({
                            label: acc.display_name || acc.account_id,
                            value: acc.account_id,
                        })),]} onChange={(value) => { setAttributes({ selectedAccountId: value, }); }} />

                <div className="msfbp-cache-area">
                    <Button className='msfbp-auth-btn' disabled={loading} onClick={handleCacheClear}>
                        {__('Clear Cache', 'my-social-feeds')} {loading && <h3 className='msfbp-wpp-loading'><Spinner /></h3>} </Button>
                </div>
            </div>

        </PanelBody>}
        <PanelBody className='bPlPanelBody msfbp-panel-body' title={__('Profile', 'my-social-feeds')} initialOpen={false}>
            {/* Profile  */}
            <ToggleControl className={`bPlMT20`} label={__('Profile', 'my-social-feeds')} checked={isProfile} onChange={(val) => setAttributes({ isProfile: val })} />

            {isProfile && <>
                <ToggleControl label={__('Profile Image', 'my-social-feeds')} className='bPlMT20' checked={isProfileImg}
                    onChange={(val) => { setAttributes({ isProfileImg: val }); }}
                />
                <ToggleControl label={__('Display Name', 'my-social-feeds')} className='bPlMT20' checked={isDisplayName}
                    onChange={(val) => { setAttributes({ isDisplayName: val }); }} />

                <ToggleControl className='bPlMT20' label={__('Share button', 'my-social-feeds')} checked={isShareBtn} onChange={(val) => { setAttributes({ isShareBtn: val }); }} />

                <ToggleControl label={__('Following', 'my-social-feeds')} className='bPlMT20' checked={isFollowing}
                    onChange={(val) => { setAttributes({ isFollowing: val }); }} />

                <ToggleControl label={__('Followers', 'my-social-feeds')} className='bPlMT20' checked={isFollowers}
                    onChange={(val) => { setAttributes({ isFollowers: val }); }} />

                <ToggleControl label={__('Total Like', 'my-social-feeds')} className='bPlMT20' checked={isTotalLike} onChange={(val) => { setAttributes({ isTotalLike: val }); }} />

                <ToggleControl label={__('Biography', 'my-social-feeds')} className='bPlMT20' checked={isBio}
                    onChange={(val) => { setAttributes({ isBio: val }); }} />
            </>}
        </PanelBody>

        <PanelBody className='bPlPanelBody' title={__('Content/Videos', 'my-social-feeds')} initialOpen={false}>

            <ToggleControl className={`bPlMT20`} label={__('Videos', 'my-social-feeds')} checked={isVideos} onChange={(val) => setAttributes({ isVideos: val })} />

            <ToggleControl label={__('Load More', 'my-social-feeds')} className='bPlMT20' checked={isBtn?.loadMore} onChange={(val) => { setAttributes({ isBtn: { ...isBtn, loadMore: val } }); }} />
        </PanelBody>

        {isVideos && <>
            <PanelBody className='bPlPanelBody' title={__('Layout', 'my-social-feeds')} initialOpen={false}>

                <PanelRow className='bPlMT20'>
                    <Label mt='0'>{__('Feed Per Page', 'my-social-feeds')}</Label>
                    <BDevice device={feedDevice} onChange={val => setFeedDevice(val)} />
                </PanelRow>

                <RangeControl value={videosLists[feedDevice]} onChange={val => setAttributes({ videosLists: { ...videosLists, [feedDevice]: val } })} min={1} max={20} step={1} />

                    {/* column Gap  */}
                    <UnitControl className='bPlMT20' label={__('Column Gap:', 'my-social-feeds')} labelPosition='left' value={columnGap} onChange={val => setAttributes({ columnGap: val })} units={[pxUnit(30), perUnit(3), emUnit(2)]} isResetValueOnUnitChange={true} />


                    {/* row Gap  */}
                    <UnitControl className='bPlMT20' label={__('Row Gap:', 'my-social-feeds')} labelPosition='left' value={rowGap} onChange={val => setAttributes({ rowGap: val })} units={[pxUnit(40), perUnit(3), emUnit(2.5)]} isResetValueOnUnitChange={true} />


                    {/* column define option  */}
                    <PanelRow className='bPlMT20'>
                        <Label mt='0'>{__('Columns:', 'my-social-feeds')}</Label>
                        <BDevice device={device} onChange={val => setDevice(val)} />
                    </PanelRow>

                    <RangeControl value={columns[device]} onChange={val => { setAttributes({ columns: { ...columns, [device]: val } }) }} min={1} max={6} step={1} beforeIcon='grid-view' />
            </PanelBody>

            <PanelBody className='bPlPanelBody msfbp-panel-body' title={__('Video Overlay', 'my-social-feeds')} initialOpen={false}>
                <ToggleControl label={__('Show Like ', 'my-social-feeds')} className='bPlMT20' checked={isLike} onChange={(val) => { setAttributes({ isLike: val }); }} />

                <ToggleControl label={__('Show Comment ', 'my-social-feeds')} className='bPlMT20' checked={isComment} onChange={(val) => { setAttributes({ isComment: val }); }} />

                <ToggleControl label={__('Show View ', 'my-social-feeds')} className='bPlMT20' checked={isView}
                    onChange={(val) => { setAttributes({ isView: val }); }} />

            </PanelBody>
        </>}

        {isVideos &&
            <PanelBody className='bPlPanelBody' title={__('Video Image Aspect Ratio', 'my-social-feeds')} initialOpen={false}>
                <SelectControl className="bPlMT15" label={__('Ratio', 'my-social-feeds')} labelPosition="side" value={videoCoverImage?.ratio} options={options?.ratioOpt} onChange={(val) => {
                    setAttributes({ videoCoverImage: { ...videoCoverImage, ratio: val } })
                }} />
            </PanelBody>}
    </>
}
export default General;