import { useState, useEffect } from '@wordpress/element';
import { InspectorControls } from '@wordpress/block-editor';
import { TabPanel } from '@wordpress/components';



import { tabController } from '../../../utils/functions';
import { btnTiktok, comment, heart, playCount } from '../../../utils/icons';



import options from '../../../utils/options';
import getTimeFromString from '../../../utils/getTimeFromString';
import General from './General/General';
import Style from './Style/Style';
const { generalStyleTabs } = options;

const Settings = ({ attributes, elId, setAttributes, clientId, accounts }) => {
	const { videosLists, overlyIconColor, overlyIcon, viewLoadBtnIcon, loadMoreBtnColors, clearCache, profileCacheT, videoCacheT, selectedAccountId } = attributes;

	const [loading, setLoading] = useState(false);
	const [, setProModalOpen] = useState(false);

	// Cache Clear 
	const handleCacheClear = async () => {

		if (!selectedAccountId) {
			return;
		}

		setLoading(true);
		const response = await fetch(`${ttpAdminData.ajaxUrl}?action=ttp_tiktok_clear&nonce=${ttpAdminData?.nonce}&action_type=clear_cache&key=${elId}&account_id=${selectedAccountId}&profileCacheTime=${getTimeFromString(profileCacheT)}&videoCacheTime=${getTimeFromString(videoCacheT)}`);

		await response.json();
		setLoading(false);
		setAttributes({ clearCache: !clearCache });
	};

	useEffect(() => {
		handleCacheClear();
	}, [videosLists])

	useEffect(() => {
		playCount(overlyIconColor, overlyIcon?.size);
		comment(overlyIconColor, overlyIcon?.size);
		heart(overlyIconColor, overlyIcon?.size);
	}, [overlyIconColor, overlyIcon]);

	useEffect(() => {
		btnTiktok(loadMoreBtnColors?.color, viewLoadBtnIcon?.size);
	}, [viewLoadBtnIcon]);

	const requireAtt = { attributes, setAttributes, setProModalOpen, clientId }

	return <>
		<InspectorControls>
			{accounts?.length > 0 && <TabPanel className='bPlTabPanel ttpTabPanel' activeClass='activeTab' tabs={generalStyleTabs} onSelect={() => tabController()}>{tab => <>

				{'general' === tab.name && <General {...requireAtt} videosLists={videosLists} handleCacheClear={handleCacheClear} accounts={accounts} loading={loading} />}

				{'style' === tab.name && <Style {...requireAtt} />}

			</>}</TabPanel>}
		</InspectorControls>
	</>;
};
export default Settings;