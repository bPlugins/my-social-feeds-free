import { useEffect, useState, useRef } from '@wordpress/element';
import { useBlockProps } from '@wordpress/block-editor';
import { withSelect } from "@wordpress/data";

import Settings from './Settings/Settings';
import Style from '../Common/Style';
import Feeds from '../Common/Feeds';
import Authorization from '../../../Components/Authorization';
import { tabController } from '../../utils/functions';
import ClipBoard from '../../../ClipBoard';
import { ajaxUrl, nonce } from '../../../utils/data';

const Edit = (props) => {
	const { attributes, setAttributes, clientId, isSelected, currentPostId, CPTType } = props;
	const [accounts, setAccounts] = useState([]);
	useEffect(() => tabController(), [isSelected]);

	const shortcode = `[msfbp-social-feeds id=${currentPostId}]`;

	useEffect(() => {
		const fetchAccounts = async () => {
			try {
				const res = await fetch(`${ajaxUrl()}?action=msfbp_tiktok_accounts&nonce=${nonce('video')}`);
				const json = await res.json();
				// Only administrators get the list; everyone else gets an error with a text in data. The saved account then stays.
				const list = json?.success && Array.isArray(json.data) ? json.data : [];

				setAccounts(list);

				if (json?.success && !list.length) {
					setAttributes({
						authorized: false,
						selectedAccountId: '',
					});
					return;
				}

				// 🔥 old users: selectedAccountId missing -> set first account
				// if (list.length && !attributes.selectedAccountId) {
				// 	setAttributes({
				// 		selectedAccountId: list[0].account_id,
				// 		authorized: true,
				// 	});
				// }
			} catch {
				// Keep the saved account; the editor shows the connect prompt if the list is needed.
			}
		};
		fetchAccounts();
	}, []);

	const id = `msfbp-tiktok-${clientId}`;

	return (
		<>
			<Settings attributes={attributes} setAttributes={setAttributes} clientId={clientId} accounts={accounts} />

			<div {...useBlockProps()} id={id}>
				{CPTType === "msfbp" && <ClipBoard shortcode={shortcode} />}
				<Style attributes={attributes} elId={id} />

				<Feeds attributes={attributes} setAttributes={setAttributes} elId={id} isBackend={true} accounts={accounts} react={{ useState, useEffect, useRef }} Authorization={Authorization} />
			</div>
		</>
	);
};

export default withSelect((select) => {
	const currentPostId = select('core/editor')?.getCurrentPostId?.(); // no such store on the Widgets screen
	const CPTType = select('core/editor')?.getCurrentPostType?.();
	return {
		currentPostId,
		CPTType
	};
})(Edit);
