import { __ } from '@wordpress/i18n';
import { useState, useEffect } from '@wordpress/element';
import { InspectorControls } from '@wordpress/block-editor';
import { TabPanel, Button, Spinner, SelectControl } from '@wordpress/components';



import { tabController, generateString } from '../../../utils/functions';
import { btnTiktok, comment, heart, playCount } from '../../../utils/icons';



import options from '../../../utils/options';
import getTimeFromString from '../../../utils/getTimeFromString';
import General from './General/General';
import Style from './Style/Style';
import { AboutProModal } from '../../../../../../bpl-tools/ProControls';
import { adminUrl } from '../../../../twitter/utils/functions';
const { generalStyleTabs } = options;

const Settings = ({ attributes, elId, setAttributes, clientId, accounts }) => {
	const { videosLists, overlyIconColor, overlyIcon, viewLoadBtnIcon, loadMoreBtnColors, clearCache, profileCacheT, videoCacheT, selectedAccountId } = attributes;

	const [loading, setLoading] = useState(false);
	const [proModalOpen, setProModalOpen] = useState(false);
	const [postId, setPostId] = useState(null);

	const state = generateString(15);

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

	// Authorized 
	const handleUnauthorized = async () => {
		setLoading(true);
		try {
			const response = await fetch(`${ttpAdminData.ajaxUrl}?action=ttp_tiktok_clear&nonce=${ttpAdminData?.nonce}&action_type=unauthorized&key=${elId}`);
			await response.json();
			setAttributes({ authorized: false });
			setLoading(false);
		} catch (error) {
			setLoading(false)
		}
	}

	useEffect(() => {
		if (window.location.href.includes('data')) {
			// wp.data.dispatch('core/editor').autosave();
		}
		const postId = wp.data.select("core/editor").getCurrentPostId();
		setPostId(postId);
	}, []);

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