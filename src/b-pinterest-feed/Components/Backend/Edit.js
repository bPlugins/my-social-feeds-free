import { useState, useEffect } from 'react';
import { useBlockProps } from '@wordpress/block-editor';
import { produce } from 'immer';
import { withSelect } from "@wordpress/data";

import '../../editor.scss';
import Settings from './Settings/Settings';
import Layout from '../Common/Layout';
import Authorization from '../../../Components/Authorization';
import Style from '../Common/Style';
import ClipBoard from '../../../ClipBoard';
import { ajaxUrl, nonce } from '../../../utils/data';

const Edit = props => {
	const { attributes, setAttributes, clientId, currentPostId, CPTType } = props;
	const { accountInfo } = attributes;
	const { userName, boardName } = accountInfo;
	const [pins, setPins] = useState([]);
	const [status, setStatus] = useState();
	const [loading, setLoading] = useState(false);
	const [allNames, setAllNames] = useState([]);

	const shortcode = `[msfbp-social-feeds id=${currentPostId}]`;

	const updateObject = (obj, key, val, otherKey = null) => {
		const newObj = produce(attributes[obj], draft => {
			if (null !== otherKey) {
				draft[key][otherKey] = val;
			} else {
				draft[key] = val;
			}
		});
		setAttributes({ [obj]: newObj });
	}

	const fetchPins = async () => {
		setLoading(true);
		try {
			const res = await fetch(`${ajaxUrl()}?${new URLSearchParams({ action: 'msfbp_pinterest_feed', userName: userName || '', boardName: boardName || '', nonce: nonce('pinterest') })}`);
			const response = await res.json();

			setPins(response.data?.data);
			setStatus(response.success ? response.data : 404); // Every error shows the name fields again.
		} catch {
			setStatus(404);
		} finally {
			setLoading(false);
		}
	}

	useEffect(() => {
		fetchPins();
	}, []);

	const id = `msfbp-pinterest-${clientId}`;

	// if(status === 40){
	// 	return <div>Board name not found</div>;
	// }

	const fetchAccountNames = async () => {
		try {
			const res = await fetch(
				`${ajaxUrl()}?action=msfbp-get-pinterest-credentials&nonce=${nonce('authorization')}`
			);
			const data = await res.json();
			setAllNames(data?.data || []);
		} catch {
			setAllNames([]);
		}
	};

	useEffect(() => {
		fetchAccountNames();
	}, []);

	return <>
		<Settings allNames={allNames} clientId={clientId} attributes={attributes} setAttributes={setAttributes} fetchPins={fetchPins} updateObject={updateObject} />

		<div {...useBlockProps()} id={id}>
			{CPTType === "msfbp" && <ClipBoard shortcode={shortcode} />}

			<Style attributes={attributes} eleId={id} />
			<Layout isBackEnd={true} allNames={allNames} attributes={attributes} pins={pins} elId={id} status={status} loading={loading} setAttributes={setAttributes} fetchPins={fetchPins} Authorization={Authorization} />
		</div>
	</>;
}
export default withSelect((select) => {
	const currentPostId = select('core/editor')?.getCurrentPostId?.(); // no such store on the Widgets screen
	const CPTType = select('core/editor')?.getCurrentPostType?.();
	return {
		currentPostId,
		CPTType
	};
})(Edit);