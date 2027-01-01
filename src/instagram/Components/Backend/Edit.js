import { useEffect, useState } from 'react';
import { __ } from '@wordpress/i18n';
import { InnerBlocks, useBlockProps } from "@wordpress/block-editor";
import { withSelect } from "@wordpress/data";

import Settings from './Settings/Settings';
import Style from '../Common/Style';
import Feeds from '../../Feeds';
import Loading from '../Loading';
import useAllAccounts from '../../hooks/useAllAccounts';
import Authorization from '../../../Components/Authorization';
import ClipBoard from '../../../ClipBoard';
import { ajaxUrl, nonce } from '../../../utils/data';
import { LEGACY_TOKEN } from '../../utils/options';

const Edit = props => {

	const { attributes, setAttributes, clientId, currentPostId, CPTType } = props;
	const { accessToken, tokenId } = attributes;
	const [pageNumber, setPageNumber] = useState(1);
	const [tokens, setTokens] = useState([]);
	const { loading } = useAllAccounts();
	const blockProps = useBlockProps();
	const shortcode = `[msfbp-social-feeds id=${currentPostId}]`;

	const fetchTokens = async () => {
		try {
			const res = await fetch(
				`${ajaxUrl()}?action=msfbp-get-instagram-access-token&nonce=${nonce('authorization')}`
			);
			const json = await res.json();
			// Only administrators get the list; everyone else gets an error with a text in data.
			setTokens(json?.success && Array.isArray(json.data) ? json.data : []);
		} catch {
			setTokens([]);
		}
	};

	useEffect(() => {
		fetchTokens();
	}, []);

	if (loading) {
		return <Loading />
	}

	const authorizationProps = {
		"title": __("Connect Your Instagram Account", "my-social-feeds"),
		"description": __("To continue, please connect your Instagram account.We only access basic profile and media data.", "my-social-feeds"),
		"button": __("Connect New Account", "my-social-feeds"),
		"selectControlLabel": __("Choose Connected Account", "my-social-feeds")
	};

	// The server sends each token's id, label and a shortened form, never the token.
	const updatedData = tokens.map(item => ({
		label: item.label && item.label.trim() !== "" ? item.label : item.short,
		value: item.id
	}));

	const options = [{ label: __('Select Account', 'my-social-feeds'), value: '' }, ...updatedData];
	// The block saves only the token's id. A token saved in the block by an older version is removed when an account is chosen.
	const onChangeAccount = (val) => {
		if (LEGACY_TOKEN !== val) {
			setAttributes({ tokenId: val, accessToken: [''] });
		}
	}

	const authorizationMeinProps = { options, onChangeAccount, authorizationProps, attributes, setAttributes };

	return <>
		<Settings tokens={updatedData} attributes={attributes} setAttributes={setAttributes} clientId={clientId} setPageNumber={setPageNumber} />

		<div {...blockProps} id={`msfbp-instagram-${clientId}`}>
			{CPTType === "msfbp" && <ClipBoard shortcode={shortcode} />}
			<Style attributes={attributes} clientId={clientId} />

			{tokenId || accessToken?.[0] ? <Feeds attributes={attributes} pageNumber={pageNumber} setPageNumber={setPageNumber} /> : <Authorization {...authorizationMeinProps} />}
		</div>

		<InnerBlocks templateLock={false} allowedBlocks={["bpifb/my-social-feeds", "ttp/tiktok-player", "bpf/b-pinterest-feed", "etf/twitter-feed"]} />
	</>;
};
export default withSelect((select) => {
	const currentPostId = select('core/editor')?.getCurrentPostId?.(); // no such store on the Widgets screen
	const CPTType = select('core/editor')?.getCurrentPostType?.();
	return {
		currentPostId,
		CPTType
	};
})(Edit);