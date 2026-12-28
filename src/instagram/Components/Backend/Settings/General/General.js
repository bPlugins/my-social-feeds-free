import { useState } from 'react';
import { __ } from '@wordpress/i18n';
import { PanelBody, PanelRow, RangeControl, SelectControl, __experimentalUnitControl as UnitControl, __experimentalNumberControl as NumberControl, Dashicon } from '@wordpress/components';
import { Label } from '../../../../../../../bpl-tools/Components';
import { BDevice } from '../../../../../../../bpl-tools/Components/Deprecated';
import { emUnit, perUnit, pxUnit } from '../../../../../../../bpl-tools/utils/options';
import { LEGACY_TOKEN, timePeriods } from '../../../../utils/options';
import { remLocal } from '../../../../not_used/services';
import InsertFeeds from '../../../../../utils/InsertFeeds';
import { adminUrl } from '../../../../../utils/data';

const General = ({ attributes, setAttributes, setPageNumber, clientId, tokens }) => {

    const { accessToken, tokenId, itemVisible, columns, columnGap, rowGap, cacheTime,
        cacheTimePeriod, cId, blockType } = attributes;

    // Blocks saved before 1.0.11 hold the token; it keeps working until an account is chosen.
    const legacy = !tokenId && !!accessToken?.[0];
    const accountOptions = [{ label: __('Select Account', 'my-social-feeds'), value: '' }, ...(legacy ? [{ label: __('Account saved in this block', 'my-social-feeds'), value: LEGACY_TOKEN }] : []), ...tokens];

    const redirect = adminUrl('edit.php?post_type=msfbp&page=my-social-feeds-settings#/authorization-settings');


    const [device, setDevice] = useState('desktop');
    return <>
        <PanelBody className='bPlPanelBody help' title={__('Help', 'my-social-feeds')} initialOpen={false}>
            <div className='helpItem'>
                <a href='https://bplugins.com/docs/my-social-feeds/' target='_blank' rel='noreferrer'><Dashicon icon='book' />{__('Read Documentation', 'my-social-feeds')}</a>
            </div>

            <div className='helpItem rateUs'>
                <a href='https://wordpress.org/support/plugin/my-social-feeds/reviews/#new-post' target='_blank' rel='noreferrer'>
                    <span><Dashicon icon='star-filled' />{__('Would you please rate us?', 'my-social-feeds')}</span>
                    <span>{__('We are new and we need your help to grow!🙏', 'my-social-feeds')}</span>
                </a>
            </div>
        </PanelBody>

        <InsertFeeds blockType={blockType} clientId={clientId} />

        <PanelBody className='bPlPanelBody' title={__('Instagram Settings', 'my-social-feeds')}>

            {/* <div className='msfHelpLine'>

                <Label className='bPlMB5'>{__('Access Token:', 'my-social-feeds')}</Label>
                <a href='https://www.youtube.com/watch?v=9zLjvdAV60A' target='_blank' rel='noreferrer'>{__('Help', 'my-social-feeds')}</a>
            </div> */}
            {/* <TextControl value={accessToken[0]} onChange={val => setAttributes({ accessToken: [val] })} /> */}

            <SelectControl label={__('Choose Account:', 'my-social-feeds')} options={accountOptions} value={tokenId || (legacy ? LEGACY_TOKEN : '')} onChange={val => LEGACY_TOKEN !== val && setAttributes({ tokenId: val, accessToken: [''] })} />
            {legacy && <p className="msfbp-ig-help-text">{__('This block was saved with the token itself. Choose the account again so the post keeps only a reference to it.', 'my-social-feeds')}</p>}

            <p className="msfbp-ig-help-text">{__('Select an account or create multiple accounts from Instagram Settings.', 'my-social-feeds')} <a href={redirect} target="_blank" rel="noreferrer" > {__('Create an account', 'my-social-feeds')} </a> </p>


            <PanelRow className='msfbp-cache-time-row bPlMT20'>
                <Label className=''>{__('Cache Time:', 'my-social-feeds')}</Label>
                <NumberControl value={cacheTime} onChange={val => { setAttributes({ cacheTime: parseInt(val) }); remLocal(`ifbData-${cId}`); }} />
                <SelectControl value={cacheTimePeriod} onChange={val => { setAttributes({ cacheTimePeriod: val }); remLocal(`ifbData-${cId}`); }} options={timePeriods} />
            </PanelRow>
        </PanelBody>

        <PanelBody className='bPlPanelBody' title={__('Layout Settings', 'my-social-feeds')} initialOpen={false}>
            <Label className='bPlMB5'>{__('Item Visible:', 'my-social-feeds')}</Label>
            <RangeControl value={itemVisible} onChange={val => {
                setAttributes({ itemVisible: val });
                setPageNumber(1);
            }} min={1} max={100} step={1} />


            <PanelRow className='bPlMT20'>
                <Label className='bPlMB5'>{__('Columns:', 'my-social-feeds')}</Label>
                <BDevice device={device} onChange={val => setDevice(val)} />
            </PanelRow>
            <RangeControl value={columns[device]} onChange={val => { setAttributes({ columns: { ...columns, [device]: val } }) }} min={1} max={6} step={1} beforeIcon='grid-view' />

            <UnitControl className='bPlMT20' label={__('Column Gap:', 'my-social-feeds')} labelPosition='left' value={columnGap} onChange={val => setAttributes({ columnGap: val })} units={[pxUnit(), perUnit(), emUnit()]} />

            <UnitControl className='bPlMT20' label={__('Row Gap:', 'my-social-feeds')} labelPosition='left' value={rowGap} onChange={val => setAttributes({ rowGap: val })} units={[pxUnit(), perUnit(), emUnit()]} />
        </PanelBody>
    </>
}
export default General;