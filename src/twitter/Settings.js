import { useRef } from 'react';
import { __ } from '@wordpress/i18n';
import { InspectorControls, BlockControls, AlignmentToolbar } from '@wordpress/block-editor';
import { PanelBody, TabPanel, TextControl, SelectControl, __experimentalUnitControl as UnitControl, __experimentalBoxControl as BoxControl } from '@wordpress/components';
import { produce } from 'immer';

// Settings Components
import { Label, Typography, ShadowControl } from '../../../bpl-tools/Components';
import ColorsControl from '../utils/ColorsControl';
import { BorderControl } from '../../../bpl-tools/Components/Deprecated';

import { tabController } from '../../../bpl-tools/utils/functions';
import { emUnit, perUnit, pxUnit, vhUnit } from '../../../bpl-tools/utils/options';

import { generalStyleTabs, yesNoOptions, themes, types } from './utils/options';
import { withSelect } from '@wordpress/data';
import InsertFeeds from '../utils/InsertFeeds';
import MoreInPro from '../utils/MoreInPro';

const Settings = ({ attributes, setAttributes, updateObj, currentPostId, currentPostType, clientId }) => {
	const { userName, type, config, alignment, border, shadow, button } = attributes;
	const { theme, width, height, scrolling } = config;
	const { tweetText, icon, typo, colors, padding } = button;
	const isFreeType = types.some(t => t.value === type); // A block saved by Pro may hold a type the free plugin does not offer

	const clickToCopyToolTipRef = useRef(null);
	const clickToCopyRef = useRef(null);

	const clickToCopy = () => {
		if (clickToCopyRef.current) {
			clickToCopyRef.current.select();

			document.execCommand('copy');
			clickToCopyToolTipRef.current.textContent = __('Copied Successfully!', 'my-social-feeds');
			setTimeout(() => {
				clickToCopyToolTipRef.current.textContent = __('Copy To Clipboard', 'my-social-feeds');
			}, 1500);
		}
	}


	return <>

		<InspectorControls>
			{
				type && <>

					{currentPostType == "easy-twitter-feeds" && <div className='msfbp-twitter-shortcode' >
						<TextControl value={`[etf id=${currentPostId}]`} className='components-text-control__input' label={__('Copy Shortcode', 'my-social-feeds')} onClick={clickToCopy} ref={clickToCopyRef} />
						<span className='msfbp-tooltip' ref={clickToCopyToolTipRef}>{__('Copy To Clipboard', 'my-social-feeds')}</span>
					</div>}
				</>

			}

			<TabPanel className='bPlTabPanel' activeClass='activeTab' tabs={generalStyleTabs} onSelect={tabController}>{tab => <>
				{'general' === tab.name && <>

					<InsertFeeds blockType={'etf/twitter-feed'} clientId={clientId} />

					{
						type && <>
							<PanelBody className='bPlPanelBody' title={__('Twitter Feed', 'my-social-feeds')}>

								<SelectControl className='bPlMT20' label={__('Type', 'my-social-feeds')} labelPosition='left' value={isFreeType ? type : ''} onChange={val => setAttributes({ type: val })} options={isFreeType ? types : [{ label: __('Choose a feed type', 'my-social-feeds'), value: '' }, ...types]} />

								{['timeline', 'follow', 'tweet'].includes(type) && <>
									<Label className='bPlMB5'>{__('Username:', 'my-social-feeds')}</Label>
									<TextControl value={userName} onChange={val => setAttributes({ userName: val })} />
								</>}
							</PanelBody>

							{'timeline' === type && <PanelBody className='bPlPanelBody' title={__('Config', 'my-social-feeds')} initialOpen={false}>
								<UnitControl label={__('Width:', 'my-social-feeds')} labelPosition='left' value={width} onChange={val => updateObj('config', 'width', val)} units={[pxUnit(610), emUnit(35), perUnit(100)]} />

								<UnitControl className='bPlMT20' label={__('Height:', 'my-social-feeds')} labelPosition='left' value={height} onChange={val => updateObj('config', 'height', val)} units={[pxUnit(500), emUnit(30), vhUnit(80)]} />

								<SelectControl className='bPlMT20' label={__('Scrolling?', 'my-social-feeds')} labelPosition='left' value={scrolling} onChange={val => updateObj('config', 'scrolling', val)} options={yesNoOptions} />

								<SelectControl className='bPlMT20' label={__('Theme', 'my-social-feeds')} labelPosition='left' value={theme} onChange={val => updateObj('config', 'theme', val)} options={themes} />
							</PanelBody>}


							{'tweet' === type && <PanelBody className='bPlPanelBody msfbp-add-remove-items msfbp-edit-item' title={__('Tweet Button', 'my-social-feeds')}>
								<Label className='bPlMB5'>{__('Tweet Text:', 'my-social-feeds')}</Label>
								<TextControl value={tweetText} onChange={val => updateObj('button', 'tweetText', val)} />

							</PanelBody>}

						</>
					}
				</>}


				{'style' === tab.name && <>

					{
						type && <>

							<PanelBody className='bPlPanelBody' title={__('Twitter', 'my-social-feeds')}>
								<BorderControl label={__('Border:', 'my-social-feeds')} value={border} onChange={val => setAttributes({ border: val })} defaults={{ radius: '5px' }} />

								<ShadowControl label={__('Shadow:', 'my-social-feeds')} value={shadow} onChange={val => setAttributes({ shadow: val })} produce={produce} />
							</PanelBody>


							{['follow', 'tweet'].includes(type) && <PanelBody className='bPlPanelBody' title={__('Button', 'my-social-feeds')}>
								<UnitControl label={__('Icon Width:', 'my-social-feeds')} labelPosition='left' value={icon.width} onChange={val => updateObj('button', 'icon', val, 'width')} units={[pxUnit(28)]} />

								<UnitControl className='bPlMT20' label={__('Icon Height:', 'my-social-feeds')} labelPosition='left' value={icon.height} onChange={val => updateObj('button', 'icon', val, 'height')} units={[pxUnit(20)]} />

								<Typography className='bPlMT20' label={__('Typography:', 'my-social-feeds')} value={typo} onChange={val => updateObj('button', 'typo', val)} defaults={{ fontSize: { desktop: 14 } }} />

								<ColorsControl className='bPlMT20' label={__('Colors:', 'my-social-feeds')} value={colors} onChange={val => updateObj('button', 'colors', val)} defaults={{ color: "#fff", bg: "#1d9bf0" }} />

								<br />

								<BoxControl label={__('Padding:', 'my-social-feeds')} value={padding} onChange={val => updateObj('button', 'padding', val)} resetValues={{ top: "6px", right: "10px", bottom: "6px", left: "10px" }} />
							</PanelBody>}
						</>
					}
				</>}
			</>}</TabPanel>

			<MoreInPro />
		</InspectorControls>

		<BlockControls>
			<AlignmentToolbar value={alignment} onChange={val => setAttributes({ alignment: val })} describedBy={__('Twitter Alignment', 'my-social-feeds')} alignmentControls={[
				{ title: __('Twitter in left', 'my-social-feeds'), align: 'left', icon: 'align-left' },
				{ title: __('Twitter in center', 'my-social-feeds'), align: 'center', icon: 'align-center' },
				{ title: __('Twitter in right', 'my-social-feeds'), align: 'right', icon: 'align-right' }
			]} />
		</BlockControls>
	</>;
};
export default withSelect((select) => {
	const { getCurrentPostId, getCurrentPostType } = select('core/editor');
	return {
		currentPostId: getCurrentPostId(),
		currentPostType: getCurrentPostType()
	}
})(Settings);