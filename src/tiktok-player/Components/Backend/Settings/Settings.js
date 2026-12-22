import { useState, useEffect } from '@wordpress/element';
import { InspectorControls } from '@wordpress/block-editor';
import { TabPanel } from '@wordpress/components';



import { tabController } from '../../../utils/functions';
import { comment, heart, playCount } from '../../../utils/icons';



import options from '../../../utils/options';
import getTimeFromString from '../../../utils/getTimeFromString';
import General from './General/General';
import Style from './Style/Style';
import MoreInPro from '../../../../utils/MoreInPro';
import { ajaxUrl, nonce } from '../../../../utils/data';
const { generalStyleTabs } = options;

const Settings = ({ attributes, elId, setAttributes, clientId, accounts }) => {
	const { videosLists, overlyIconColor, overlyIcon, clearCache, profileCacheT, videoCacheT, selectedAccountId } = attributes;

	const [loading, setLoading] = useState(false);

	// Cache Clear 
	const handleCacheClear = async () => {

		if (!selectedAccountId) {
			return;
		}

		setLoading(true);
		const response = await fetch(`${ajaxUrl()}?action=msfbp_tiktok_clear&nonce=${nonce('tiktok')}&action_type=clear_cache&key=${elId}&account_id=${selectedAccountId}&profileCacheTime=${getTimeFromString(profileCacheT)}&videoCacheTime=${getTimeFromString(videoCacheT)}`);

		await response.json();
		setLoading(false);
		setAttributes({ clearCache: !clearCache });
	};

	useEffect(() => {
		playCount(overlyIconColor, overlyIcon?.size);
		comment(overlyIconColor, overlyIcon?.size);
		heart(overlyIconColor, overlyIcon?.size);
	}, [overlyIconColor, overlyIcon]);

	const requireAtt = { attributes, setAttributes, clientId }

	return <>
		<InspectorControls>
			{accounts?.length > 0 && <TabPanel className='bPlTabPanel ttpTabPanel' activeClass='activeTab' tabs={generalStyleTabs} onSelect={() => tabController()}>{tab => <>

				{'general' === tab.name && <General {...requireAtt} videosLists={videosLists} handleCacheClear={handleCacheClear} accounts={accounts} loading={loading} />}

				{'style' === tab.name && <Style {...requireAtt} />}

			</>}</TabPanel>}

			<MoreInPro />
		</InspectorControls>
	</>;
};
export default Settings;